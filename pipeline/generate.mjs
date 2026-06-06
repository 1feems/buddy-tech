#!/usr/bin/env node
// ── Lesson Dev entry point ────────────────────────────────────────────────────
//
// Lesson Dev (scaffold all pages for a session/lesson):
//   node pipeline/generate.mjs --template lesson-dev \
//     --course rust-school --session 8 \
//     --transcript pipeline/transcripts/rust-school/cleaned/lesson-8-traits-and-abstractions.txt \
//     --title "Traits and Abstractions"
//
// Mark lesson complete (after pages are filled):
//   node pipeline/generate.mjs --status lesson_dev_complete --course rust-school --session 8
//
// Single asset (YouTube script, Instagram, article):
//   node pipeline/generate.mjs --template youtube-script \
//     --course rust-school --session 8 \
//     --transcript <path> --title "..."
//
// Courses:   rust-school | rust-for-solana | ai
// Templates: lesson-dev | lesson | youtube-script | instagram | article

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RUST_JOURNEY = path.resolve(ROOT, "../rust-journey");
const TEMPLATES = path.resolve(ROOT, "templates");
const TODAY = new Date().toISOString().slice(0, 10);

// ── Course routing ─────────────────────────────────────────────────────────────

const COURSE_ROUTES = {
  "rust-school":     { repo: RUST_JOURNEY, base: "rust-school/lessons", unit: "session" },
  "rust-for-solana": { repo: ROOT,         base: "lessons/solana/rust-for-solana", unit: "lesson" },
  "ai":              { repo: ROOT,         base: "lessons/ai",           unit: "lesson" },
};

// ── Lesson Dev page maps ───────────────────────────────────────────────────────
// Defines which stubs to create and which template file to seed each one with.

function lessonDevPages(course, unit) {
  const route = COURSE_ROUTES[course];
  if (!route) throw new Error(`Unknown course: ${course}. Choose: ${Object.keys(COURSE_ROUTES).join(", ")}`);

  const unitFolder = `${route.unit}-${unit}`;

  if (course === "rust-school") {
    const journeyBase = path.join(RUST_JOURNEY, "rust-school");
    const buddyBase   = path.join(ROOT, "lessons/rust-school");
    return [
      {
        out:      path.join(journeyBase, "lessons",  unitFolder, "01-overview.md"),
        template: path.join(TEMPLATES, "OVERVIEW-TEMPLATE.md"),
        label:    "rust-journey — overview",
      },
      {
        out:      path.join(journeyBase, "lessons",  unitFolder, "02-lesson-recap.md"),
        template: path.join(TEMPLATES, "LESSON-RECAP-TEMPLATE.md"),
        label:    "rust-journey — lesson recap",
      },
      {
        out:      path.join(journeyBase, "lessons",  unitFolder, "03-study-guide.md"),
        template: path.join(TEMPLATES, "RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md"),
        label:    "rust-journey — study guide",
      },
      {
        out:      path.join(journeyBase, "homework", unitFolder, "homework.md"),
        template: path.join(TEMPLATES, "HOMEWORK-TEMPLATE.md"),
        label:    "rust-journey — homework",
      },
      {
        out:      path.join(buddyBase, unitFolder, "02-synthesis.md"),
        template: path.join(__dirname, "SYNTHESIS-TEMPLATE.md"),
        label:    "buddy-tech — synthesis",
      },
      {
        out:      path.join(buddyBase, unitFolder, "06-exercise.md"),
        template: path.join(TEMPLATES, "EXERCISE-TEMPLATE.md"),
        label:    "buddy-tech — exercise",
      },
    ];
  }

  const base = path.join(route.repo, route.base, unitFolder);
  const commonPages = [
    {
      out:      path.join(base, "01-overview.md"),
      template: path.join(TEMPLATES, "OVERVIEW-TEMPLATE.md"),
      label:    "overview",
    },
    {
      out:      path.join(base, "02-lesson-recap.md"),
      template: path.join(TEMPLATES, "LESSON-RECAP-TEMPLATE.md"),
      label:    "lesson recap",
    },
    {
      out:      path.join(base, "03-lesson.md"),
      template: path.join(TEMPLATES, "PRACTITIONER-LESSON-TEMPLATE.md"),
      label:    "lesson",
    },
  ];

  if (course === "ai") {
    commonPages.push({
      out:      path.join(ROOT, "docs/applied", `${TODAY}-lesson-${unit}-apply.md`),
      template: path.join(TEMPLATES, "APPLY-TEMPLATE.md"),
      label:    "apply note",
    });
  }

  return commonPages;
}

// ── Template variable substitution ────────────────────────────────────────────

function fillPlaceholders(content, { title, session, transcriptPath }) {
  const displayTitle = title || `Session ${session}`;
  const sessionNum   = session || "?";

  return content
    .replace(/\[Session\/Topic Title\]/g,             displayTitle)
    .replace(/\[Lesson\/Session Number\]: \[Title\]/g, `Session ${sessionNum}: ${displayTitle}`)
    .replace(/\[SESSION NUMBER\]/g,                   sessionNum)
    .replace(/\[Topic Title\]/g,                      displayTitle)
    .replace(/\[Title\]/g,                            displayTitle)
    .replace(/\[N\]/g,                                sessionNum)
    .replace(/\[YYYY-MM-DD\]/g,                       TODAY)
    .replace(/\[path\/to\/transcript\.txt\]/g,         transcriptPath || "")
    .replace(/path\/to\/transcript\.txt/g,             transcriptPath || "");
}

// ── Supabase ───────────────────────────────────────────────────────────────────

function supabaseHeaders() {
  const key = process.env.SUPABASE_SERVICE_KEY;
  return {
    "Content-Type":  "application/json",
    "apikey":        key,
    "Authorization": `Bearer ${key}`,
  };
}

async function logEvent(sourceId, toStatus, notes = "") {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key || !sourceId) return;
  const res = await fetch(`${url}/rest/v1/pipeline_events`, {
    method:  "POST",
    headers: { ...supabaseHeaders(), Prefer: "return=minimal" },
    body:    JSON.stringify({ source_id: sourceId, agent: "generate.mjs", to_status: toStatus, notes: notes || null }),
  });
  if (!res.ok) console.warn(`  Event log failed: ${res.status}`);
}

async function supabaseInsert(row) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) {
    console.log("  (Supabase env not set — skipping DB write)");
    return null;
  }
  const res = await fetch(`${url}/rest/v1/sources`, {
    method:  "POST",
    headers: { ...supabaseHeaders(), Prefer: "return=representation" },
    body:    JSON.stringify(row),
  });
  if (!res.ok) {
    console.warn(`  Supabase insert failed: ${res.status} — ${await res.text()}`);
    return null;
  }
  const data = await res.json();
  const id = data[0]?.id ?? null;
  if (id) await logEvent(id, row.pipeline_status || "pending", "Source created");
  return id;
}

async function supabaseUpdateStatus(course, lesson, status, extra = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return;

  // Fetch source ID first so we can log the event
  const selectRes = await fetch(
    `${url}/rest/v1/sources?course=eq.${encodeURIComponent(course)}&lesson=eq.${encodeURIComponent(lesson)}&select=id`,
    { headers: supabaseHeaders() }
  );
  const sourceId = selectRes.ok ? (await selectRes.json())[0]?.id ?? null : null;

  const filter = `course=eq.${encodeURIComponent(course)}&lesson=eq.${encodeURIComponent(lesson)}`;
  const res = await fetch(`${url}/rest/v1/sources?${filter}`, {
    method:  "PATCH",
    headers: supabaseHeaders(),
    body:    JSON.stringify({ pipeline_status: status, ...extra }),
  });
  if (!res.ok) {
    console.warn(`  Supabase status update failed: ${res.status}`);
  }

  await logEvent(sourceId, status, extra.output_path ? `output_path: ${extra.output_path}` : "");
}

// ── Lesson Dev runner ──────────────────────────────────────────────────────────

async function runLessonDev({ course, session, transcriptPath, title }) {
  const route      = COURSE_ROUTES[course];
  const unitLabel  = `${route.unit}-${session}`;
  const pages      = lessonDevPages(course, session);

  console.log(`\nLesson Dev — ${course} / ${unitLabel}`);
  console.log(`Transcript : ${transcriptPath || "(not provided)"}`);
  console.log(`Pages      : ${pages.length}\n`);

  // Supabase: record that transcript is ready
  const sourceId = await supabaseInsert({
    course,
    lesson:          unitLabel,
    title:           title || `${route.unit.charAt(0).toUpperCase() + route.unit.slice(1)} ${session}`,
    url:             transcriptPath || "",
    pipeline_status: "transcript_ready",
    track:           course === "ai" ? "all" : "study",
  });

  if (sourceId) console.log(`  Supabase: source created (id=${sourceId})\n`);

  const created = [];

  for (const page of pages) {
    // Skip files that already exist — never silently overwrite lesson work
    try {
      await fs.access(page.out);
      console.log(`  skip  ${page.label} (already exists)`);
      continue;
    } catch {}

    let templateContent;
    try {
      templateContent = await fs.readFile(page.template, "utf8");
    } catch {
      console.warn(`  WARN  template not found: ${page.template}`);
      continue;
    }

    const content = fillPlaceholders(templateContent, { title, session, transcriptPath });
    await fs.mkdir(path.dirname(page.out), { recursive: true });
    await fs.writeFile(page.out, content, "utf8");
    console.log(`  wrote ${page.label}`);
    created.push(page.out);
  }

  console.log(`\n${created.length} page(s) scaffolded.`);

  if (created.length > 0) {
    console.log("\nNext steps:");
    console.log("  1. Fill in each page from the transcript");
    console.log("  2. Commit and push both repos");
    console.log(`  3. Run: node pipeline/generate.mjs --status lesson_dev_complete --course ${course} --session ${session}`);
    console.log("  4. Asset Dev can then pick up from Supabase\n");
  }
}

// ── Status-only update ─────────────────────────────────────────────────────────

async function runStatusUpdate({ course, session, status, outputPath }) {
  const route = COURSE_ROUTES[course];
  if (!route) {
    console.error(`Unknown course: ${course}`);
    process.exit(1);
  }
  const unitLabel = `${route.unit}-${session}`;
  await supabaseUpdateStatus(course, unitLabel, status, outputPath ? { output_path: outputPath } : {});
  console.log(`Status updated → ${status} (${course} / ${unitLabel})`);
}

// ── Single-file asset builders (Asset Dev path) ────────────────────────────────

function buildSingleLesson(transcript, title, course, session) {
  const displayTitle = title || `Session ${session || "?"}`;
  return `# ${displayTitle} — Lesson

> Synthesized from transcript. Fill in each section from the transcript.

---

## The Concept

<!-- What is the core idea? Plain English. -->

${transcript.slice(0, 400).trim()}…

---

## The Analogy

<!-- What everyday thing does this remind you of? -->

---

## The Code

\`\`\`rust
// example here
\`\`\`

---

## Why It Matters for Solana

<!-- One paragraph connecting this concept to Solana. -->

---

## Key Terms

| Term | What it means |
|------|--------------|
| | |

---

## Summary

-
-
-
`;
}

function buildYouTubeScript(transcript, title) {
  const displayTitle = title || "Untitled";
  return `# ${displayTitle} — YouTube Script

> Tone: smart friend explaining to a non-technical person. Max 15 words per sentence.

---

## Hook (0:00 – 0:30)

<!-- One question or bold statement. Why should they watch? -->

---

## Setup (0:30 – 1:00)

<!-- What are we covering? What will they know by the end? -->

---

## Section 1

<!-- First main point. Use examples from the transcript. -->

---

## Section 2

<!-- Second main point. -->

---

## Section 3

<!-- Third main point if needed. -->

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

> 10th grade reading level. Smart friend tone. No jargon without defining it first.

---

## Introduction

<!-- 2-3 sentences. Why does this topic matter? What will the reader get? -->

---

## Section 1: [Heading]

<!-- First main point. Keep paragraphs short (3-4 sentences max). -->

---

## Section 2: [Heading]

<!-- Second main point. -->

---

## Section 3: [Heading]

<!-- Third main point if needed. -->

---

## Takeaway

<!-- One sentence. What should the reader remember or do next? -->

---

*Source transcript excerpt:*

> ${transcript.slice(0, 300).trim()}…
`;
}

// ── Output routing (single-file assets) ───────────────────────────────────────

const SINGLE_OUTPUT_DIRS = {
  "lesson":         (course, session) => {
    const route = COURSE_ROUTES[course];
    if (!route) throw new Error(`Unknown course: ${course}`);
    return path.join(route.repo, route.base, `${route.unit}-${session}`);
  },
  "youtube-script": () => path.join(ROOT, "content/scripts/youtube"),
  "instagram":      () => path.join(ROOT, "content/scripts/instagram"),
  "article":        () => path.join(ROOT, "content/articles"),
};

function singleOutputFilename(template, title, session) {
  const slug = (title || "output").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (template === "lesson")         return "03-lesson.md";
  if (template === "youtube-script") return `${slug}-script.md`;
  if (template === "instagram")      return `${slug}-instagram.md`;
  if (template === "article")        return `${slug}-article.md`;
  return `${slug}.md`;
}

async function runSingleAsset({ template, course, session, transcriptPath, title }) {
  const builders = {
    "lesson":         buildSingleLesson,
    "youtube-script": buildYouTubeScript,
    "instagram":      buildInstagram,
    "article":        buildArticle,
  };

  if (!builders[template]) {
    console.error(`Unknown template: ${template}. Choose: lesson-dev, lesson, youtube-script, instagram, article`);
    process.exit(1);
  }

  let transcript = "";
  if (transcriptPath) {
    try {
      transcript = await fs.readFile(path.resolve(transcriptPath), "utf8");
    } catch (e) {
      console.error(`Could not read transcript: ${transcriptPath}\n${e.message}`);
      process.exit(1);
    }
  }

  const content  = builders[template](transcript, title, course, session);
  const dirFn    = SINGLE_OUTPUT_DIRS[template];
  const outDir   = dirFn(course, session);
  const filename = singleOutputFilename(template, title, session);
  const outPath  = path.join(outDir, filename);

  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(outPath, content, "utf8");
  console.log(`Generated: ${outPath}`);
}

// ── Arg parser ────────────────────────────────────────────────────────────────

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

// ── Entry point ───────────────────────────────────────────────────────────────

async function main() {
  const args = parseArgs(process.argv);
  const { template, status, course, session, transcript, title, output } = args;

  // Status-only update: node generate.mjs --status lesson_dev_complete --course x --session n
  if (status) {
    if (!course || !session) {
      console.error("--status requires --course and --session");
      process.exit(1);
    }
    await runStatusUpdate({ course, session, status, outputPath: output });
    return;
  }

  if (!template || !course) {
    console.error([
      "Usage:",
      "  node pipeline/generate.mjs --template lesson-dev --course <course> --session <n> --transcript <path> [--title <title>]",
      "  node pipeline/generate.mjs --template youtube-script --course <course> --session <n> --transcript <path> [--title <title>]",
      "  node pipeline/generate.mjs --status lesson_dev_complete --course <course> --session <n>",
      "",
      "Courses:   rust-school | rust-for-solana | ai",
      "Templates: lesson-dev | lesson | youtube-script | instagram | article",
    ].join("\n"));
    process.exit(1);
  }

  if (template === "lesson-dev") {
    if (!session) {
      console.error("--template lesson-dev requires --session <n>");
      process.exit(1);
    }
    await runLessonDev({ course, session, transcriptPath: transcript, title });
    return;
  }

  await runSingleAsset({ template, course, session, transcriptPath: transcript, title });
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
