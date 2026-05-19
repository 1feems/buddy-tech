import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QUEUE_FILE = path.join(__dirname, "queue.json");
const port = Number(process.env.PORT || 4322);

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
