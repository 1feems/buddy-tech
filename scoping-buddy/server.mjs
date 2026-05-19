import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appRoot = __dirname;
const defaultProjects = [
  { id: "buddy", name: "buddy", path: "/Users/feems/Desktop/buddy tech" },
  { id: "aibtc", name: "aibtc", path: "/Users/feems/Desktop/aibtcagent-workspace" },
  { id: "retail", name: "retail", path: "/Users/feems/Desktop/retail-content-agent-workspace" }
];
const port = Number(process.env.PORT || 4321);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

async function loadProjects() {
  const registryPath = path.join(appRoot, "projects.json");
  try {
    return JSON.parse(await fs.readFile(registryPath, "utf8"));
  } catch {
    await fs.writeFile(registryPath, JSON.stringify(defaultProjects, null, 2), "utf8");
    return defaultProjects;
  }
}

async function getProject(projectId) {
  const projects = await loadProjects();
  return projects.find((project) => project.id === projectId) || projects[0];
}

function pathsFor(project) {
  const buddyRoot = path.join(project.path, ".vibebuddy");
  return {
    buddyRoot,
    cardsDir: path.join(buddyRoot, "cards"),
    sessionsDir: path.join(buddyRoot, "sessions"),
    currentScopeFile: path.join(buddyRoot, "current-scope.json")
  };
}

async function ensureBuddyFiles(project) {
  const { buddyRoot, cardsDir, sessionsDir } = pathsFor(project);
  await fs.mkdir(cardsDir, { recursive: true });
  await fs.mkdir(sessionsDir, { recursive: true });

  const projectFile = path.join(buddyRoot, "PROJECT.md");
  const workboardFile = path.join(buddyRoot, "WORKBOARD.md");

  await writeIfMissing(projectFile, `# Project

Name: ${project.name}

## Purpose
Describe what this project is for.

## Default Start Rule
Before coding, choose or create one scoped card. Keep the session small enough to finish.
`);

  await writeIfMissing(workboardFile, `# Workboard

This folder is the shared scope layer for Codex, Claude, Hermes, and the human.

## Columns
- Backlog
- Scoped
- Doing
- Done
- Parked

## Session Rule
1. Read this workboard.
2. Pick or create one card.
3. Confirm the timebox and out-of-scope list.
4. Work only that card.
5. Update the card and latest session note before stopping.
`);
}

async function writeIfMissing(filePath, content) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, content, "utf8");
  }
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function sendJson(res, data, status = 200) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}

function safeProjectPath(project, inputPath) {
  const resolved = path.resolve(project.path, inputPath || "");
  if (!resolved.startsWith(project.path)) {
    throw new Error("Path is outside the project");
  }
  return resolved;
}

async function listUsefulFiles(project) {
  const entries = await fs.readdir(project.path, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => /\.(md|txt|rtf)$/i.test(name))
    .sort((a, b) => {
      const score = (name) => (/handoff/i.test(name) ? 0 : /\.(md)$/i.test(name) ? 1 : 2);
      return score(a) - score(b) || a.localeCompare(b);
    });
}

function excerpt(text, max = 2800) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}\n\n[Excerpt trimmed by Scoping Buddy]`;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 52) || "scope-card";
}

function estimateTimebox(intent) {
  const lower = intent.toLowerCase();
  if (/\b(ideat|plan|outline|scope|think|decide|map)\b/.test(lower)) return 15;
  if (/\b(fix|bug|edit|draft|write|generate|create)\b/.test(lower)) return 25;
  if (/\b(build|implement|integrate|refactor)\b/.test(lower)) return 45;
  if (/\b(research|compare|audit|review)\b/.test(lower)) return 30;
  return 25;
}

function inferActions(intent, contextText, timebox = 25) {
  const lower = `${intent}\n${contextText}`.toLowerCase();
  const short = timebox <= 25;
  const roomy = timebox >= 60;
  if (lower.includes("lesson 2") || lower.includes("lesson-02") || lower.includes("solana lesson")) {
    const actions = [
      "Read the handoff for the current lesson pipeline and constraints.",
      "Find the source material already available for this lesson.",
      "Draft the smallest Lesson 2 content block from that source.",
      "Write the next missing input or question if the source material is not enough."
    ];
    if (short) return actions.slice(0, 2).concat("Stop with a short note naming the exact next content step.");
    if (roomy) return actions.concat("Save the drafted block and update the session note.");
    return actions.slice(0, 3);
  }
  if (lower.includes("lesson-01") || lower.includes("lesson 1")) {
    const actions = [
      "Read the lesson template and the Lesson 1 course spec.",
      "Pull only the source material needed for Lesson 1.",
      "Draft LESSON-01.md and stop for review."
    ];
    return short ? actions.slice(0, 2) : actions;
  }
  if (/\b(agent|flow|workflow)\b/.test(lower)) {
    return [
      "Write the one-sentence job of the agent.",
      "List the inputs, decision step, and output.",
      "Pick the first tiny test case."
    ];
  }
  if (/\b(ui|app|page|screen|frontend)\b/.test(lower)) {
    return [
      "Identify the first screen or control that proves the idea.",
      "Build only the smallest usable version.",
      "Run it once and capture what still feels unclear."
    ];
  }
  return [
    "State the smallest useful outcome.",
    "Do one concrete pass toward that outcome.",
    "Stop and write what changed plus the next step."
  ];
}

function inferOutOfScope(intent, contextText) {
  const lower = `${intent}\n${contextText}`.toLowerCase();
  const base = ["No polishing unless it proves the scoped goal.", "No unrelated refactors.", "No new systems unless the card requires them."];
  if (lower.includes("lesson")) return ["Do not generate later lessons.", "Do not redesign the template.", "Do not build the web app yet."];
  if (lower.includes("agent")) return ["No UI until the agent flow is clear.", "No auth, database, or deployment.", "No framework switching."];
  return base;
}

function makeScope({ intent, timebox, contextFile, contextText }) {
  const cleanIntent = intent.trim();
  const title = cleanIntent.length > 72 ? `${cleanIntent.slice(0, 69)}...` : cleanIntent;
  const scopedTimebox = Number.isFinite(Number(timebox)) && Number(timebox) > 0 ? Number(timebox) : estimateTimebox(cleanIntent);
  const actions = inferActions(cleanIntent, contextText, scopedTimebox);
  const outOfScope = inferOutOfScope(cleanIntent, contextText);
  const doneEnough = actions.at(-1) || "The scoped outcome exists and the next step is written down.";

  return {
    title,
    status: "Scoped",
    timebox: scopedTimebox,
    goal: cleanIntent,
    actions,
    doneEnough,
    outOfScope,
    context: contextFile ? [contextFile] : []
  };
}

function cardMarkdown(card) {
  return `# Card: ${card.title}

Status: ${card.status}
Timebox: ${card.timebox} min
Updated: ${new Date().toISOString()}

## Goal
${card.goal}

## Do
${card.actions.map((item) => `- ${item}`).join("\n")}

## Done Enough
${card.doneEnough}

## Out Of Scope
${card.outOfScope.map((item) => `- ${item}`).join("\n")}

## Context
${card.context.length ? card.context.map((item) => `- ${item}`).join("\n") : "- No context file selected"}

## Session Prompt
Before helping, read this card. Confirm the scope and timebox with me. Work only the items in "Do". If I drift, point back to "Out Of Scope".

## Notes
- Created by Scoping Buddy.
`;
}

function parseCard(fileName, text) {
  const title = text.match(/^# Card:\s*(.+)$/m)?.[1] || fileName.replace(/\.md$/, "");
  const status = text.match(/^Status:\s*(.+)$/m)?.[1] || "Backlog";
  const timebox = text.match(/^Timebox:\s*(.+)$/m)?.[1] || "25 min";
  return { fileName, title, status, timebox };
}

async function handleApi(req, res, url) {
  const project = await getProject(url.searchParams.get("project") || "buddy");
  await ensureBuddyFiles(project);
  const { cardsDir, sessionsDir, currentScopeFile } = pathsFor(project);

  if (req.method === "GET" && url.pathname === "/api/projects") {
    return sendJson(res, { projects: await loadProjects() });
  }

  if (req.method === "GET" && url.pathname === "/api/project") {
    const files = await listUsefulFiles(project);
    return sendJson(res, {
      id: project.id,
      root: project.path,
      projectName: project.name,
      files
    });
  }

  if (req.method === "GET" && url.pathname === "/api/context") {
    const file = url.searchParams.get("file");
    const filePath = safeProjectPath(project, file);
    const text = await fs.readFile(filePath, "utf8");
    return sendJson(res, { file, text: excerpt(text) });
  }

  if (req.method === "GET" && url.pathname === "/api/cards") {
    const files = await fs.readdir(cardsDir).catch(() => []);
    const cards = [];
    for (const fileName of files.filter((name) => name.endsWith(".md")).sort()) {
      const text = await fs.readFile(path.join(cardsDir, fileName), "utf8");
      cards.push(parseCard(fileName, text));
    }
    return sendJson(res, { cards });
  }

  if (req.method === "POST" && url.pathname === "/api/scope") {
    const body = await readBody(req);
    const scope = makeScope(body);
    return sendJson(res, { scope, markdown: cardMarkdown(scope) });
  }

  if (req.method === "GET" && url.pathname === "/api/current-scope") {
    try {
      return sendJson(res, JSON.parse(await fs.readFile(currentScopeFile, "utf8")));
    } catch {
      return sendJson(res, { scope: null, markdown: "" });
    }
  }

  if (req.method === "POST" && url.pathname === "/api/current-scope") {
    const body = await readBody(req);
    const scope = body.scope || makeScope(body);
    const markdown = body.markdown || cardMarkdown(scope);
    const payload = {
      scope,
      markdown,
      updatedAt: new Date().toISOString()
    };
    await fs.writeFile(currentScopeFile, JSON.stringify(payload, null, 2), "utf8");
    return sendJson(res, payload);
  }

  if (req.method === "POST" && url.pathname === "/api/cards") {
    const body = await readBody(req);
    const scope = body.scope;
    const markdown = cardMarkdown(scope);
    const stamp = new Date().toISOString().slice(0, 10);
    const fileName = `${stamp}-${slugify(scope.title)}.md`;
    await fs.writeFile(path.join(cardsDir, fileName), markdown, "utf8");
    await fs.writeFile(path.join(sessionsDir, "latest.md"), `# Latest Session

Card: ${fileName}
Started: ${new Date().toISOString()}

## Scope
${markdown}
`, "utf8");
    return sendJson(res, { fileName, markdown });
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
  console.log(`Scoping Buddy running at http://127.0.0.1:${port}`);
  console.log(`App root: ${appRoot}`);
});
