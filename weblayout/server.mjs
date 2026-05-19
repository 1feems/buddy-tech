import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QUEUE_FILE = path.join(__dirname, "queue.json");
const SOURCES_CSV = path.join(__dirname, "../sources.csv");
const port = Number(process.env.PORT || 4322);

const CSV_HEADERS = ["url","title","type","course","lesson","what_is_it","notes","transcript_status"];

function csvEscape(val) {
  if (val == null) return "";
  const s = String(val);
  return s.includes(",") || s.includes('"') || s.includes("\n")
    ? `"${s.replace(/"/g, '""')}"` : s;
}

async function appendSources(rows) {
  let existing = "";
  try { existing = await fs.readFile(SOURCES_CSV, "utf8"); } catch { /* new file */ }
  const hasHeader = existing.startsWith("url,");
  const lines = rows.map(r =>
    CSV_HEADERS.map(h => csvEscape(h === "transcript_status" ? "Not Pulled" : r[h === "what_is_it" ? "what_is_it" : h])).join(",")
  );
  const append = (hasHeader ? "" : CSV_HEADERS.join(",") + "\n") + lines.join("\n") + "\n";
  await fs.appendFile(SOURCES_CSV, append, "utf8");
}

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

async function loadQueue() {
  try {
    return JSON.parse(await fs.readFile(QUEUE_FILE, "utf8"));
  } catch {
    return [];
  }
}

async function saveQueue(queue) {
  await fs.writeFile(QUEUE_FILE, JSON.stringify(queue, null, 2), "utf8");
}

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

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/queue") {
    const queue = await loadQueue();
    return sendJson(res, { queue });
  }

  if (req.method === "POST" && url.pathname === "/api/queue") {
    const body = await readBody(req);
    if (!body.url) return sendJson(res, { error: "url is required" }, 400);
    const queue = await loadQueue();
    const item = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      addedAt: new Date().toISOString(),
      url: body.url,
      title: body.title || "",
      type: body.type || "YouTube Video",
      course: body.course || "Rust + Solana",
      whatIsIt: body.whatIsIt || "",
      content: body.content || [],
      lesson: body.lesson || "",
      topic: body.topic || "",
      tool: body.tool || "",
      notes: body.notes || "",
    };
    queue.push(item);
    await saveQueue(queue);
    return sendJson(res, { item, count: queue.length });
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/queue/")) {
    const id = url.pathname.slice("/api/queue/".length);
    const queue = await loadQueue();
    const filtered = queue.filter((item) => item.id !== id);
    await saveQueue(filtered);
    return sendJson(res, { count: filtered.length });
  }

  if (req.method === "DELETE" && url.pathname === "/api/queue") {
    await saveQueue([]);
    return sendJson(res, { cleared: true });
  }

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

  if (req.method === "GET" && url.pathname === "/api/sources") {
    try {
      const csv = await fs.readFile(SOURCES_CSV, "utf8");
      const lines = csv.trim().split("\n").filter(Boolean);
      if (lines.length < 2) return sendJson(res, { sources: [] });
      const headers = lines[0].split(",");
      const sources = lines.slice(1).map(line => {
        const vals = line.match(/(".*?"|[^,]+|(?<=,)(?=,)|^(?=,)|(?<=,)$)/g) || [];
        const obj = {};
        headers.forEach((h, i) => { obj[h] = (vals[i] || "").replace(/^"|"$/g, "").trim(); });
        return obj;
      });
      return sendJson(res, { sources });
    } catch { return sendJson(res, { sources: [] }); }
  }

  if (req.method === "POST" && url.pathname === "/api/sources") {
    const body = await readBody(req);
    const rows = Array.isArray(body) ? body : [body];
    if (!rows.length || !rows[0].url) return sendJson(res, { error: "url is required" }, 400);
    await appendSources(rows);
    return sendJson(res, { saved: rows.length });
  }

  return sendJson(res, { error: "Not found" }, 404);
}

async function serveStatic(req, res, url) {
  const requested = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = path.join(__dirname, "public", requested);
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(path.join(__dirname, "public"))) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(resolved);
    const type = contentTypes[path.extname(resolved)] || "application/octet-stream";
    res.writeHead(200, { "content-type": type });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
    } else {
      await serveStatic(req, res, url);
    }
  } catch (error) {
    sendJson(res, { error: error.message }, 500);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Link Intake running at http://127.0.0.1:${port}`);
});
