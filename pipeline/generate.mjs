#!/usr/bin/env node
// Usage: node pipeline/generate.mjs --transcript <path> --template <type> --course <course> [--title <title>] [--session <n>] [--lesson <n>]
//
// Templates: lesson | youtube-script | instagram | article
// Courses:   rust-school | rust-for-solana | ai
//
// Reads the transcript file and a template, then writes the output file to the
// right content folder. Agents (e.g. Hermes) can call this the same way a human would.

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RUST_JOURNEY = path.resolve(ROOT, "../rust-journey");

// ── Routing ───────────────────────────────────────────────────────────────────
// rust-school → rust-journey repo (public, session-based)
// rust-for-solana → buddy-tech/lessons/rust-for-solana/ (lesson-based)
// ai → buddy-tech/lessons/ai/ (lesson-based)

const COURSE_ROUTES = {
  "rust-school":    { repo: RUST_JOURNEY, base: "rust-school/lessons", unit: "session" },
  "rust-for-solana": { repo: ROOT,        base: "lessons/rust-for-solana", unit: "lesson" },
  "ai":             { repo: ROOT,        base: "lessons/ai", unit: "lesson" },
};

const OUTPUT_DIRS = {
  "lesson":         (course, session) => {
    const route = COURSE_ROUTES[course];
    if (!route) throw new Error(`Unknown course: ${course}. Choose: ${Object.keys(COURSE_ROUTES).join(", ")}`);
    const unitFolder = session ? `${route.unit}-${session}` : "";
    return path.join(route.repo, route.base, unitFolder);
  },
  "youtube-script": () => path.join(ROOT, "content/scripts/youtube"),
  "instagram":      () => path.join(ROOT, "content/scripts/instagram"),
  "article":        () => path.join(ROOT, "content/articles"),
};

function outputFilename(template, title, session) {
  const slug = (title || "output")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (template === "lesson") return "03-lesson.md";
  if (template === "youtube-script") return `${slug}-script.md`;
  if (template === "instagram") return `${slug}-instagram.md`;
  if (template === "article") return `${slug}-article.md`;
  return `${slug}.md`;
}

// ── Template builders ─────────────────────────────────────────────────────────

function buildLesson(transcript, title, course, session) {
  const displayTitle = title || `Session ${session || "?"}`;
  return `# ${displayTitle} — Lesson

> Synthesized from transcript. Edit this file to refine the lesson.

---

## The Concept

<!-- What is the core idea? Explain it in plain English. -->

${transcript.slice(0, 400).trim()}…

---

## The Analogy

<!-- What everyday thing does this remind you of? -->

---

## The Code

<!-- Show the simplest possible example. -->

\`\`\`rust
// example here
\`\`\`

---

## Why It Matters for Solana

<!-- One paragraph connecting this concept to Solana programs. -->

---

## Key Terms

| Term | What it means |
|------|--------------|
| | |

---

## Summary

<!-- 3 bullet points max. What should the learner remember? -->

-
-
-
`;
}

function buildYouTubeScript(transcript, title) {
  const displayTitle = title || "Untitled";
  return `# ${displayTitle} — YouTube Script

> Tone: smart friend explaining to a non-technical person. Max 15 words per sentence. Conversational.

---

## Hook (0:00 – 0:30)

<!-- One question or bold statement that grabs attention. Why should they watch? -->

---

## Setup (0:30 – 1:00)

<!-- What are we covering today? What will they know by the end? -->

---

## Section 1

<!-- First main point. Keep it tight. Use examples from the transcript below. -->

---

## Section 2

<!-- Second main point. -->

---

## Section 3 (if needed)

<!-- Third main point. -->

---

## Wrap + CTA

<!-- Summarize in one sentence. Tell them what to do next. -->

---

## Source Transcript Excerpt

${transcript.slice(0, 600).trim()}
`;
}

function buildInstagram(transcript, title) {
  const displayTitle = title || "Untitled";
  return `# ${displayTitle} — Instagram Carousel

> Max 8-10 words per slide. Hook must stop the scroll.

---

## Slide 1 — Hook

<!-- Bold statement or question. 6-8 words max. -->

---

## Slide 2

<!-- First idea. Short. -->

---

## Slide 3

<!-- Second idea. Short. -->

---

## Slide 4

<!-- Third idea. Short. -->

---

## Slide 5

<!-- Fourth idea. Short. -->

---

## Slide 6 — CTA

<!-- What should they do or remember? -->

---

## Caption

<!-- 2-3 sentences. Conversational. Hashtags at the bottom. -->

#rust #solana #web3 #programming #buildinpublic
`;
}

function buildArticle(transcript, title) {
  const displayTitle = title || "Untitled";
  return `# ${displayTitle}

> 10th grade reading level. Smart friend tone. No jargon without defining it.

---

## Introduction

<!-- 2-3 sentences. Why does this topic matter? What will the reader get? -->

---

## Section 1: [Heading]

<!-- First main point. Use examples. Keep paragraphs short (3-4 sentences max). -->

---

## Section 2: [Heading]

<!-- Second main point. -->

---

## Section 3: [Heading] (if needed)

<!-- Third main point. -->

---

## Takeaway

<!-- One sentence. What should the reader remember or do next? -->

---

*Source transcript excerpt:*

> ${transcript.slice(0, 300).trim()}…
`;
}

// ── Main ──────────────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      args[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv);

  if (!args.transcript || !args.template || !args.course) {
    console.error(
      "Usage: node pipeline/generate.mjs --transcript <path> --template <lesson|youtube-script|instagram|article> --course <rust-school|rust-for-solana|ai> [--title <title>] [--session <n>]"
    );
    process.exit(1);
  }

  const { transcript: transcriptPath, template, course, title, session } = args;

  const templateBuilders = {
    "lesson":         buildLesson,
    "youtube-script": buildYouTubeScript,
    "instagram":      buildInstagram,
    "article":        buildArticle,
  };

  if (!templateBuilders[template]) {
    console.error(`Unknown template: ${template}. Choose: lesson, youtube-script, instagram, article`);
    process.exit(1);
  }

  if (!COURSE_ROUTES[course] && template === "lesson") {
    console.error(`Unknown course: ${course}. Choose: ${Object.keys(COURSE_ROUTES).join(", ")}`);
    process.exit(1);
  }

  let transcript;
  try {
    transcript = await fs.readFile(path.resolve(transcriptPath), "utf8");
  } catch (e) {
    console.error(`Could not read transcript: ${transcriptPath}\n${e.message}`);
    process.exit(1);
  }

  const content = templateBuilders[template](transcript, title, course, session);
  const dirFn = OUTPUT_DIRS[template];
  const outDir = dirFn(course, session);
  const filename = outputFilename(template, title, session);
  const outPath = path.join(outDir, filename);

  await fs.mkdir(outDir, { recursive: true });

  // warn if a lesson.mdx already exists — don't silently overwrite
  if (template === "lesson") {
    try {
      await fs.access(outPath);
      console.warn(`Warning: ${outPath} already exists. Overwriting.`);
    } catch {}
  }

  await fs.writeFile(outPath, content, "utf8");
  console.log(`Generated: ${outPath}`);
}

main();
