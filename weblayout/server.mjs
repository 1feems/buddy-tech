import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const exec = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCES_CSV      = path.join(__dirname, "../sources.csv");
const LESSONS_JSON     = path.join(__dirname, "lessons.json");
const TRANSCRIPTS_RS   = path.join(__dirname, "../pipeline/transcripts/rust-school");
const TRANSCRIPTS_SOL  = path.join(__dirname, "../pipeline/transcripts/rust-solana");
const port = Number(process.env.PORT || 4322);

// ── Supabase config ──────────────────────────────────────────────────────────
const SB_URL = process.env.SUPABASE_URL || "https://sjpocroqycxdcwunuxch.supabase.co";
const SB_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || "";
const SB_HEADERS = {
  "apikey": SB_KEY,
  "Authorization": `Bearer ${SB_KEY}`,
  "Content-Type": "application/json",
  "Prefer": "return=representation",
};

async function sbReady() {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/sources?limit=1`, { headers: SB_HEADERS });
    return r.ok;
  } catch { return false; }
}

async function sbInsert(rows) {
  const payload = rows.map(r => ({
    url:               r.url,
    title:             r.title             || null,
    type:              r.type              || "YouTube Video",
    course:            r.course            || null,
    lesson:            r.lesson            || null,
    what_is_it:        r.what_is_it        || null,
    notes:             r.notes             || null,
    transcript_status: "Not Pulled",
  }));
  const res = await fetch(`${SB_URL}/rest/v1/sources`, {
    method: "POST",
    headers: SB_HEADERS,
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function sbSelect() {
  const res = await fetch(`${SB_URL}/rest/v1/sources?order=added_at.desc`, { headers: SB_HEADERS });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function sbDelete(id) {
  const res = await fetch(`${SB_URL}/rest/v1/sources?id=eq.${id}`, {
    method: "DELETE",
    headers: SB_HEADERS,
  });
  if (!res.ok) throw new Error(await res.text());
}

async function sbUpdate(id, fields) {
  const res = await fetch(`${SB_URL}/rest/v1/sources?id=eq.${id}`, {
    method: "PATCH",
    headers: SB_HEADERS,
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ── CSV fallback ─────────────────────────────────────────────────────────────
const CSV_HEADERS = ["url","title","type","course","lesson","what_is_it","notes","transcript_status"];

function csvEscape(val) {
  if (val == null) return "";
  const s = String(val);
  return s.includes(",") || s.includes('"') || s.includes("\n")
    ? `"${s.replace(/"/g, '""')}"` : s;
}

async function csvAppend(rows) {
  let existing = "";
  try { existing = await fs.readFile(SOURCES_CSV, "utf8"); } catch {}
  const hasHeader = existing.startsWith("url,");
  const lines = rows.map(r =>
    CSV_HEADERS.map(h => csvEscape(h === "transcript_status" ? "Not Pulled" : r[h])).join(",")
  );
  const out = (hasHeader ? "" : CSV_HEADERS.join(",") + "\n") + lines.join("\n") + "\n";
  await fs.appendFile(SOURCES_CSV, out, "utf8");
}

async function csvRead() {
  try {
    const csv = await fs.readFile(SOURCES_CSV, "utf8");
    const lines = csv.trim().split("\n").filter(Boolean);
    if (lines.length < 2) return [];
    const headers = lines[0].split(",");
    return lines.slice(1).map((line, i) => {
      const vals = line.match(/(".*?"|[^,]+|(?<=,)(?=,)|^(?=,)|(?<=,)$)/g) || [];
      const obj = { id: `csv-${i}` };
      headers.forEach((h, j) => { obj[h] = (vals[j] || "").replace(/^"|"$/g, "").trim(); });
      return obj;
    });
  } catch { return []; }
}

// ── Shared helpers ───────────────────────────────────────────────────────────
async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function sendJson(res, data, status = 200) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
  });
  res.end(JSON.stringify(data, null, 2));
}

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css":  "text/css; charset=utf-8",
  ".js":   "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

// ── API handlers ─────────────────────────────────────────────────────────────
async function handleApi(req, res, url) {

  // Status — is Supabase live?
  if (req.method === "GET" && url.pathname === "/api/status") {
    const live = await sbReady();
    return sendJson(res, { supabase: live, mode: live ? "supabase" : "csv" });
  }

  // YouTube metadata
  if (req.method === "GET" && url.pathname === "/api/youtube-meta") {
    const videoUrl = url.searchParams.get("url");
    if (!videoUrl) return sendJson(res, { error: "url is required" }, 400);
    try {
      const [oEmbedRes, pageRes] = await Promise.all([
        fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(videoUrl)}&format=json`),
        fetch(videoUrl, { headers: { "User-Agent": "Mozilla/5.0" } }),
      ]);
      if (!oEmbedRes.ok) return sendJson(res, { error: "Not a valid YouTube URL" }, 404);
      const data = await oEmbedRes.json();
      let description = "";
      if (pageRes.ok) {
        const html = await pageRes.text();
        const match = html.match(/<meta name="description" content="([^"]+)"/);
        if (match) description = match[1].replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).trim();
      }
      return sendJson(res, { title: data.title, author: data.author_name, description });
    } catch (e) {
      return sendJson(res, { error: e.message }, 500);
    }
  }

  // READ all sources
  if (req.method === "GET" && url.pathname === "/api/sources") {
    try {
      if (await sbReady()) {
        const sources = await sbSelect();
        return sendJson(res, { sources, mode: "supabase" });
      }
    } catch {}
    const sources = await csvRead();
    return sendJson(res, { sources, mode: "csv" });
  }

  // CREATE sources
  if (req.method === "POST" && url.pathname === "/api/sources") {
    const body = await readBody(req);
    const rows = Array.isArray(body) ? body : [body];
    if (!rows.length || !rows[0].url) return sendJson(res, { error: "url is required" }, 400);
    try {
      if (await sbReady()) {
        const inserted = await sbInsert(rows);
        await csvAppend(rows); // keep CSV in sync as backup
        return sendJson(res, { saved: rows.length, mode: "supabase", records: inserted });
      }
    } catch (e) {
      console.error("Supabase insert failed, falling back to CSV:", e.message);
    }
    await csvAppend(rows);
    return sendJson(res, { saved: rows.length, mode: "csv" });
  }

  // DELETE a source by id
  if (req.method === "DELETE" && url.pathname.startsWith("/api/sources/")) {
    const id = url.pathname.slice("/api/sources/".length);
    if (!id) return sendJson(res, { error: "id required" }, 400);
    try {
      if (await sbReady()) {
        await sbDelete(id);
        return sendJson(res, { deleted: id, mode: "supabase" });
      }
    } catch (e) {
      return sendJson(res, { error: e.message }, 500);
    }
    return sendJson(res, { error: "Delete only supported when Supabase is live" }, 400);
  }

  // UPDATE a source by id
  if (req.method === "PATCH" && url.pathname.startsWith("/api/sources/")) {
    const id = url.pathname.slice("/api/sources/".length);
    const fields = await readBody(req);
    try {
      if (await sbReady()) {
        const updated = await sbUpdate(id, fields);
        return sendJson(res, { updated, mode: "supabase" });
      }
    } catch (e) {
      return sendJson(res, { error: e.message }, 500);
    }
    return sendJson(res, { error: "Update only supported when Supabase is live" }, 400);
  }

  // ── Lessons API ──────────────────────────────────────────────────────────────

  // GET all lessons
  if (req.method === "GET" && url.pathname === "/api/lessons") {
    try {
      const data = await fs.readFile(LESSONS_JSON, "utf8");
      return sendJson(res, JSON.parse(data));
    } catch (e) {
      return sendJson(res, { error: e.message }, 500);
    }
  }

  // PATCH a lesson URL
  if (req.method === "PATCH" && url.pathname.match(/^\/api\/lessons\/\d+$/)) {
    const id = Number(url.pathname.split("/").pop());
    const { url: lessonUrl } = await readBody(req);
    try {
      const data = JSON.parse(await fs.readFile(LESSONS_JSON, "utf8"));
      const lesson = data.find(l => l.id === id);
      if (!lesson) return sendJson(res, { error: "Lesson not found" }, 404);
      lesson.url = lessonUrl || "";
      if (!lessonUrl) lesson.transcript_status = "Not Pulled";
      await fs.writeFile(LESSONS_JSON, JSON.stringify(data, null, 2));
      return sendJson(res, lesson);
    } catch (e) {
      return sendJson(res, { error: e.message }, 500);
    }
  }

  // POST pull transcript for a lesson
  if (req.method === "POST" && url.pathname.match(/^\/api\/lessons\/\d+\/pull-transcript$/)) {
    const id = Number(url.pathname.split("/")[3]);
    try {
      const data = JSON.parse(await fs.readFile(LESSONS_JSON, "utf8"));
      const lesson = data.find(l => l.id === id);
      if (!lesson?.url) return sendJson(res, { error: "No URL set for this lesson" }, 400);
      await fs.mkdir(TRANSCRIPTS_SOL, { recursive: true });
      await exec("node", [
        path.join(__dirname, "../pipeline/pull-transcript.mjs"),
        lesson.url,
        TRANSCRIPTS_SOL,
      ]);
      lesson.transcript_status = "Pulled";
      await fs.writeFile(LESSONS_JSON, JSON.stringify(data, null, 2));
      return sendJson(res, { ok: true, file: `pipeline/transcripts/rust-solana/` });
    } catch (e) {
      // mark as failed
      try {
        const data = JSON.parse(await fs.readFile(LESSONS_JSON, "utf8"));
        const lesson = data.find(l => l.id === id);
        if (lesson) { lesson.transcript_status = "Failed"; await fs.writeFile(LESSONS_JSON, JSON.stringify(data, null, 2)); }
      } catch {}
      return sendJson(res, { error: e.message }, 500);
    }
  }

  // ── Rust School transcript API ────────────────────────────────────────────────

  // GET status — does the transcript file exist?
  if (req.method === "GET" && url.pathname.match(/^\/api\/rust-school\/\d+\/status$/)) {
    const session = Number(url.pathname.split("/")[3]);
    const file = path.join(TRANSCRIPTS_RS, `session-${session}-transcript.txt`);
    try {
      await fs.access(file);
      return sendJson(res, { status: "Pulled", file });
    } catch {
      return sendJson(res, { status: "Not Pulled" });
    }
  }

  // POST paste transcript text → save to file
  if (req.method === "POST" && url.pathname.match(/^\/api\/rust-school\/\d+\/transcript$/)) {
    const session = Number(url.pathname.split("/")[3]);
    const { text } = await readBody(req);
    if (!text?.trim()) return sendJson(res, { error: "text is required" }, 400);
    const file = path.join(TRANSCRIPTS_RS, `session-${session}-transcript.txt`);
    try {
      await fs.mkdir(TRANSCRIPTS_RS, { recursive: true });
      await fs.writeFile(file, text.trim(), "utf8");
      return sendJson(res, { ok: true, file: `pipeline/transcripts/rust-school/session-${session}-transcript.txt` });
    } catch (e) {
      return sendJson(res, { error: e.message }, 500);
    }
  }

  return sendJson(res, { error: "Not found" }, 404);
}

async function serveStatic(req, res, url) {
  const requested = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = path.join(__dirname, "public", requested);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.join(__dirname, "public"))) {
    res.writeHead(403); res.end("Forbidden"); return;
  }
  try {
    const data = await fs.readFile(resolved);
    const type = contentTypes[path.extname(resolved)] || "application/octet-stream";
    res.writeHead(200, { "content-type": type });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("Not found");
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/")) await handleApi(req, res, url);
    else await serveStatic(req, res, url);
  } catch (error) {
    sendJson(res, { error: error.message }, 500);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Buddy Tech running at http://127.0.0.1:${port}`);
  sbReady().then(live =>
    console.log(`Supabase: ${live ? "✓ connected" : "✗ not ready — using CSV fallback"}`)
  );
});
