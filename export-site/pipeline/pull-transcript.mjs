#!/usr/bin/env node
// Usage: node pipeline/pull-transcript.mjs <youtube-url> [output-dir]
// Downloads YouTube captions via yt-dlp and writes clean plain-text transcript.
// Output: pipeline/transcripts/<video-id>.txt (or --output-dir path)

import { execFile } from "node:child_process";
import { promises as fs } from "node:fs";
import { promisify } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";
import os from "node:os";

const exec = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── VTT → plain text ─────────────────────────────────────────────────────────
function cleanVtt(vttText) {
  const lines = vttText.split("\n");
  const seen = new Set();
  const out = [];

  for (const raw of lines) {
    const line = raw.trim();

    // skip header, metadata, blank lines, timestamp lines
    if (!line) continue;
    if (line.startsWith("WEBVTT")) continue;
    if (/^Kind:|^Language:/.test(line)) continue;
    if (/^\d{2}:\d{2}:\d{2}[.,]\d+ --> /.test(line)) continue;
    if (/^\d{2}:\d{2}[.,]\d+ --> /.test(line)) continue;

    // strip inline timing tags <00:00:01.500> and voice tags <c>, </c>, <v ...>
    const cleaned = line
      .replace(/<\d{2}:\d{2}:\d{2}\.\d+>/g, "")
      .replace(/<\/?[a-zA-Z][^>]*>/g, "")
      .trim();

    if (!cleaned) continue;

    // deduplicate — VTT repeats lines as words appear on screen
    if (!seen.has(cleaned)) {
      seen.add(cleaned);
      out.push(cleaned);
    }
  }

  // join into readable paragraphs — blank line every ~8 lines
  const paragraphs = [];
  for (let i = 0; i < out.length; i += 8) {
    paragraphs.push(out.slice(i, i + 8).join(" "));
  }
  return paragraphs.join("\n\n");
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  const url = process.argv[2];
  const outputDir = process.argv[3]
    ? path.resolve(process.argv[3])
    : path.join(__dirname, "transcripts");

  if (!url) {
    console.error("Usage: node pull-transcript.mjs <youtube-url> [output-dir]");
    process.exit(1);
  }

  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "yt-dlp-"));

  try {
    console.log(`Pulling transcript for: ${url}`);

    // try manual captions first, fall back to auto-generated
    for (const [flag, label] of [
      ["--write-subs", "manual captions"],
      ["--write-auto-subs", "auto-generated captions"],
    ]) {
      try {
        await exec("yt-dlp", [
          flag,
          "--sub-lang", "en",
          "--sub-format", "vtt",
          "--skip-download",
          "--no-playlist",
          "-o", path.join(tmpDir, "%(id)s.%(ext)s"),
          url,
        ]);

        const files = await fs.readdir(tmpDir);
        const vttFile = files.find(f => f.endsWith(".vtt"));
        if (!vttFile) continue;

        console.log(`Using ${label}`);
        const vttText = await fs.readFile(path.join(tmpDir, vttFile), "utf8");
        const transcript = cleanVtt(vttText);

        if (!transcript.trim()) {
          console.warn("VTT was empty after cleaning — trying next source");
          continue;
        }

        // derive output filename from video ID
        const videoId = vttFile.replace(/\..*$/, "");
        await fs.mkdir(outputDir, { recursive: true });
        const outFile = path.join(outputDir, `${videoId}.txt`);
        await fs.writeFile(outFile, transcript, "utf8");

        console.log(`Saved to: ${outFile}`);
        console.log(`Lines: ~${transcript.split("\n\n").length} paragraphs`);
        return;
      } catch {}
    }

    console.error("No captions found for this video.");
    process.exit(1);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

main();
