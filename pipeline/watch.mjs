#!/usr/bin/env node
// ── Pipeline Watcher ──────────────────────────────────────────────────────────
//
// Polls Supabase every 30 seconds.
// When a source reaches lesson_dev_complete, runs Asset Dev and updates status.
//
// Hardened with:
//   - Pre-flight check: verifies lesson output exists before firing Asset Dev
//   - Circuit breaker: stops retrying a source after MAX_FAILURES attempts
//   - Compensation: resets status to lesson_dev_complete if Asset Dev fails
//
// Usage: node pipeline/watch.mjs
// Requires: SUPABASE_URL and SUPABASE_SERVICE_KEY env vars

import { execSync }        from "node:child_process";
import { promises as fs }  from "node:fs";
import path                from "node:path";
import { fileURLToPath }   from "node:url";

const __dirname    = path.dirname(fileURLToPath(import.meta.url));
const ROOT         = path.resolve(__dirname, "..");
const RUST_JOURNEY = path.resolve(ROOT, "../rust-journey");
const POLL_MS      = 30_000;
const MAX_FAILURES = 3;

// Per-source failure counts — circuit breaker state
const failureCounts = new Map();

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

async function setStatus(url, key, id, status, notes = "") {
  const res = await fetch(`${url}/rest/v1/sources?id=eq.${id}`, {
    method:  "PATCH",
    headers: headers(key),
    body:    JSON.stringify({ pipeline_status: status }),
  });
  if (!res.ok) console.warn(`  Status update failed: ${res.status}`);
  await logEvent(url, key, id, status, notes);
}

async function logEvent(url, key, sourceId, toStatus, notes = "") {
  if (!sourceId) return;
  const res = await fetch(`${url}/rest/v1/pipeline_events`, {
    method:  "POST",
    headers: { ...headers(key), Prefer: "return=minimal" },
    body:    JSON.stringify({ source_id: sourceId, agent: "watch.mjs", to_status: toStatus, notes: notes || null }),
  });
  if (!res.ok) console.warn(`  Event log failed: ${res.status}`);
}

// ── Pre-flight check ───────────────────────────────────────────────────────────
// Verify that lesson pages actually exist before firing Asset Dev.
// Prevents Asset Dev from running on a source that was never properly built.

async function preflight(source) {
  const { course, lesson, output_path: outputPath } = source;

  // If output_path is recorded, check it directly
  if (outputPath) {
    try {
      const files = await fs.readdir(outputPath);
      if (files.length === 0) {
        return { ok: false, reason: `output_path exists but is empty: ${outputPath}` };
      }
      return { ok: true };
    } catch {
      return { ok: false, reason: `output_path not found on disk: ${outputPath}` };
    }
  }

  // Derive the path from course + lesson
  const unit     = lesson.split("-").slice(1).join("-");
  const unitType = lesson.startsWith("session") ? "session" : "lesson";
  const folder   = `${unitType}-${unit}`;

  let checkPath;
  if (course === "rust-school") {
    checkPath = path.join(RUST_JOURNEY, "rust-school/lessons", folder);
  } else {
    checkPath = path.join(ROOT, "lessons", course, folder);
  }

  try {
    const files = await fs.readdir(checkPath);
    if (files.length === 0) {
      return { ok: false, reason: `lesson folder is empty: ${checkPath}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: `lesson folder not found: ${checkPath}` };
  }
}

// ── Asset Dev runner ───────────────────────────────────────────────────────────

function runAssetDev(source) {
  const { course, lesson, title, url: transcriptPath } = source;
  const unit      = lesson.split("-").slice(1).join("-");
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
    console.log(`    ${template}`);
    execSync(`${base} --template ${template}`, { cwd: ROOT, stdio: "pipe" });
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
    const { id, course, lesson, title } = source;
    const label = `${course} / ${lesson} — ${title || "(no title)"}`;

    // ── Circuit breaker check ──────────────────────────────────────────────────
    const failures = failureCounts.get(id) || 0;
    if (failures >= MAX_FAILURES) {
      console.log(`  SKIP  ${label} — circuit open (${failures} failures). Marking failed.`);
      await setStatus(url, key, id, "asset_dev_failed", `Circuit breaker open after ${failures} failures`);
      failureCounts.delete(id);
      continue;
    }

    console.log(`  ${label}`);

    // ── Pre-flight check ───────────────────────────────────────────────────────
    const check = await preflight(source);
    if (!check.ok) {
      console.warn(`  PREFLIGHT FAILED: ${check.reason}`);
      console.warn(`  Resetting to lesson_dev_complete — pages must be built first.`);
      await setStatus(url, key, id, "lesson_dev_complete", `Pre-flight failed: ${check.reason}`);
      failureCounts.set(id, failures + 1);
      continue;
    }

    // ── Mark in-progress ───────────────────────────────────────────────────────
    // Do this first so a second watcher instance doesn't double-process.
    await setStatus(url, key, id, "asset_dev_in_progress");

    // ── Run Asset Dev ──────────────────────────────────────────────────────────
    console.log("  Scaffolding assets:");
    try {
      runAssetDev(source);
      await setStatus(url, key, id, "asset_dev_complete");
      failureCounts.delete(id); // reset on success
      console.log("  Status → asset_dev_complete\n");
    } catch (e) {
      // ── Compensation: reset status so it can be retried ──────────────────────
      console.error(`  Asset Dev failed: ${e.message}`);
      failureCounts.set(id, failures + 1);
      const remaining = MAX_FAILURES - (failures + 1);
      if (remaining > 0) {
        console.warn(`  Resetting to lesson_dev_complete — will retry (${remaining} attempt(s) left)\n`);
        await setStatus(url, key, id, "lesson_dev_complete", `Asset Dev failed (attempt ${failures + 1}): ${e.message}`);
      } else {
        console.warn(`  Max failures reached. Marking asset_dev_failed.\n`);
        await setStatus(url, key, id, "asset_dev_failed", `Max failures reached: ${e.message}`);
        failureCounts.delete(id);
      }
    }
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;

  if (!url || !key) {
    console.error([
      "Missing environment variables. Set them before running:",
      '  export SUPABASE_URL="https://sjpocroqycxdcwunuxch.supabase.co"',
      '  export SUPABASE_SERVICE_KEY="your-key"',
    ].join("\n"));
    process.exit(1);
  }

  console.log("Pipeline watcher running.");
  console.log(`Polling every ${POLL_MS / 1000}s. Circuit breaker: ${MAX_FAILURES} max failures per source.`);
  console.log("Dots = idle. New line = source found.\n");

  await poll(url, key);
  setInterval(() => poll(url, key).catch(console.error), POLL_MS);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
