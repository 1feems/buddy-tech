#!/usr/bin/env node
// ── Pipeline Watcher ──────────────────────────────────────────────────────────
//
// Polls Supabase every 30 seconds.
// When a source reaches lesson_dev_complete, runs Asset Dev scaffold and
// updates status to asset_dev_complete.
//
// Usage: node pipeline/watch.mjs
// Requires: SUPABASE_URL and SUPABASE_SERVICE_KEY env vars

import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname  = path.dirname(fileURLToPath(import.meta.url));
const ROOT       = path.resolve(__dirname, "..");
const POLL_MS    = 30_000;

// ── Supabase helpers ───────────────────────────────────────────────────────────

function headers(key) {
  return {
    "Content-Type":  "application/json",
    "apikey":        key,
    "Authorization": `Bearer ${key}`,
  };
}

async function getReadySources(url, key) {
  const filter = "pipeline_status=eq.lesson_dev_complete&track=in.(content,all)&select=*";
  const res = await fetch(`${url}/rest/v1/sources?${filter}`, {
    headers: headers(key),
  });
  if (!res.ok) throw new Error(`Supabase query failed: ${res.status} — ${await res.text()}`);
  return res.json();
}

async function setStatus(url, key, id, status) {
  const res = await fetch(`${url}/rest/v1/sources?id=eq.${id}`, {
    method:  "PATCH",
    headers: headers(key),
    body:    JSON.stringify({ pipeline_status: status }),
  });
  if (!res.ok) console.warn(`  Status update failed: ${res.status}`);
}

// ── Asset Dev runner ───────────────────────────────────────────────────────────

function runAssetDev(source) {
  const { course, lesson, title, url: transcriptPath } = source;

  // lesson is "session-8" or "lesson-3" — extract the number
  const unit = lesson.split("-").slice(1).join("-");

  const safeTitle = (title || lesson).replace(/"/g, '\\"');
  const base = [
    "node pipeline/generate.mjs",
    `--course ${course}`,
    `--session ${unit}`,
    `--title "${safeTitle}"`,
    transcriptPath ? `--transcript "${transcriptPath}"` : "",
  ].filter(Boolean).join(" ");

  const assets = ["youtube-script", "instagram", "article"];

  for (const template of assets) {
    const cmd = `${base} --template ${template}`;
    console.log(`    ${template}`);
    try {
      execSync(cmd, { cwd: ROOT, stdio: "pipe" });
    } catch (e) {
      console.error(`    failed: ${e.message}`);
    }
  }
}

// ── Poll cycle ─────────────────────────────────────────────────────────────────

async function poll(url, key) {
  let sources;
  try {
    sources = await getReadySources(url, key);
  } catch (e) {
    console.error(`\nPoll error: ${e.message}`);
    return;
  }

  if (sources.length === 0) {
    process.stdout.write(".");
    return;
  }

  console.log(`\n[${new Date().toISOString()}] ${sources.length} source(s) ready for Asset Dev\n`);

  for (const source of sources) {
    console.log(`  ${source.course} / ${source.lesson} — ${source.title || "(no title)"}`);

    // Mark in-progress first so another watcher instance doesn't double-process
    await setStatus(url, key, source.id, "asset_dev_in_progress");

    console.log("  Scaffolding assets:");
    runAssetDev(source);

    await setStatus(url, key, source.id, "asset_dev_complete");
    console.log("  Status → asset_dev_complete\n");
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;

  if (!url || !key) {
    console.error([
      "Missing environment variables.",
      "Set them before running:",
      '  export SUPABASE_URL="https://sjpocroqycxdcwunuxch.supabase.co"',
      '  export SUPABASE_SERVICE_KEY="your-key"',
    ].join("\n"));
    process.exit(1);
  }

  console.log("Pipeline watcher running.");
  console.log(`Polling every ${POLL_MS / 1000}s for lesson_dev_complete sources.`);
  console.log("Dots = idle. New line = source found.\n");

  // Run immediately on start, then on interval
  await poll(url, key);
  setInterval(() => poll(url, key).catch(console.error), POLL_MS);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
