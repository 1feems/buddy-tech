# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## START HERE NOW — Next Session

**2026-05-30 — Session 19 complete. rust-for-solana Lessons 2 and 3 fully built (10 pages total). Ready to push to GitHub.**

**What was completed this session:**

| # | Task | Artifact |
|---|---|---|
| 1 | Built all 5 pages for rust-for-solana Lesson 2 (Functions) from Trevor Sullivan transcript | `lessons/rust-for-solana/lesson-2/` |
| 2 | Built all 5 pages for rust-for-solana Lesson 3 (Basic Modules) from Trevor Sullivan transcript | `lessons/rust-for-solana/lesson-3/` |
| 3 | Updated `lessons/rust-for-solana/README.md` — course map with correct lesson order (Lesson 4 = Full Module System from Let's Get Rusty) and all 3 lessons linked | `README.md` |

**Lesson 2 pages (Functions):**
- `01-overview.md` — recording link, terms, key questions, pages nav
- `02-synthesis.md` — 13-section format, format! vs println!, Anchor instruction handler real example
- `03-lesson.md` — practitioner lesson, vending machine mental model, CPIs connection
- `04-study-guide.md` — 15-section study guide with Solana + AI agent relevance
- `05-exercise.md` — Playground exercise (add_lamports, make_message, is_above_minimum functions)

**Lesson 3 pages (Basic Modules):**
- `01-overview.md` — recording note (modules section of Trevor's video starts ~9:36)
- `02-synthesis.md` — private by default, pub mod, pub fn, child modules, Anchor lib.rs connection
- `03-lesson.md` — practitioner lesson, departments mental model
- `04-study-guide.md` — 15-section study guide
- `05-exercise.md` — Terminal exercise using VS Code to edit files (avoids nano), cargo commands only

**Key decisions made this session:**
- Lesson 2 = Functions (Playground exercise — single file)
- Lesson 3 = Basic Modules from Trevor (Terminal exercise — multi-file requires cargo project)
- Lesson 4 = Full Module System from Let's Get Rusty (packages, crates, use keyword, paths, glob)
- Exercise for Lesson 3 uses VS Code for file editing — avoids nano (user got stuck in nano previously)
- Course map updated: removed Control Flow from Lesson 2 topic (Functions only), added Lesson 4 as Full Module System

**Canonical templates used:**
- Practitioner lesson: `templates/PRACTITIONER-LESSON-TEMPLATE.md`
- Exercise: `templates/EXERCISE-TEMPLATE.md`
- Study guide: `templates/STUDY-GUIDE-TEMPLATE.md` (15-section format)

**Next session — start here:**

All changes are local. User said to push to GitHub after Lessons 2 and 3 are done — do that first: `git add -A && git commit -m "Add rust-for-solana Lessons 2 and 3" && git push`.

Then: Lesson 4 (Full Module System) using the Let's Get Rusty transcript at:
`/Users/feems/Desktop/buddy tech/pipeline/transcripts/rust-solana/Functions and Modules /Rust's Module System Explained! .rtfd/TXT.rtf`

Lesson 4 covers: packages, crates, defining modules, paths, the `use` keyword, nested paths, glob operator, modules in separate files.

---

**Previous session (2026-05-29 — Session 18 complete):**

Rust School Session 6 (Error Handling) fully built and committed. Pipeline also fully rewritten and tested.

| # | Task | Artifact |
|---|---|---|
| 1 | Renamed all `04-learning-guide.md` to `04-study-guide.md` across sessions 1–5 and rust-for-solana lesson-1 | `git mv` — history preserved |
| 2 | Fixed 3 overview page links to point to `04-study-guide.md` | Sessions 3, 4, 5 |
| 3 | Fixed `docs/DOC-INVENTORY.md` — stale template name + added missing template entries | `docs/DOC-INVENTORY.md` |
| 4 | Fully rewrote `pipeline/PIPELINE.md` — course-agnostic, two output tracks, three content types, three user flows | `pipeline/PIPELINE.md` |
| 5 | Created new pipeline infrastructure — rust-for-solana/, ai/, qa/, content/ folders + roster.md | Various folders |
| 6 | Ran Session 6 end-to-end through the pipeline — cleaned transcript, inventory update, all 6 pages | `lessons/rust-school/session-6/` |

---

## What This Is

**Buddy Tech** is a personal learning tool for a non-technical founder learning Rust (and later Solana).

**Find docs here:** Use `docs/DOC-INVENTORY.md` to see what each guide, template, spec, and plan doc is for, when to use it, and why it exists.

**Core loop:**
1. Drop a link into the intake form (`weblayout/public/index.html`)
2. Source/transcript material is stored locally in `pipeline/` and `lessons/`
3. Agents generate lesson artifacts directly in the repo
4. Study content lives in `lessons/` on GitHub
5. Scoping Buddy + `HANDOFF.md` preserve the active work plan

**Two parallel courses running simultaneously:**
- 🏫 **Rust School** — community class, Sessions 1–5, recordings. Pages live in `lessons/rust-school/` on GitHub.
- 🦀 **Learning Rust for Solana** — structured 17-lesson YouTube-based course. Structure in `lessons/rust-for-solana/` — lessons pending content.

Sources feed both. Transcripts unlock content for both. They are separate — do not mix them up.

**Study layer:** Content lives in `lessons/` on GitHub — readable directly on github.com. Mintlify/Netlify dropped as of Session 14.

**Key rule:** Lessons 1–17 are **theme buckets**, not a strict sequence. Drop content into whichever lesson it fits.

**Two subjects:**
- 🦀 Rust + Solana — lectures, tutorials, fundamentals
- 🤖 AI Tooling — AI resources, tools, workflows

---

## Roles & Outputs

| Role | Tool | Responsibilities | Output |
|---|---|---|---|
| Decision Maker | You | Drop links · study content · approve lessons | Links queued · lessons marked done |
| PM + Lesson Creator | Claude (Claude Code) | Read local sources/transcripts · write lesson pages · manage workspace | Lesson pages · updated docs |
| Source Researcher | Hermes | Research sources · analyze transcripts/content · provide scoping insights | Transcripts · summaries · scoping analysis |
| Platform Developer | Codex | Build tools · Rust exercises · Solana programs | Working software · coded exercises |
| Study Layer | GitHub repo | Store lessons, templates, transcripts, and handoffs | Readable lesson files · reproducible source artifacts |
| Session Scope Manager | VibeBuddy | Read Kanban · set 2hr focus block | Scoped session · one card at a time |

---

## Local Tools

All three pages served by the same server: `node weblayout/server.mjs` (port 4322).

| Tool | Path | URL |
|---|---|---|
| Intake Form + Sources Preview | `weblayout/public/index.html` | `http://127.0.0.1:4322` — paste URL → auto-fills title/type/description → Review → Submit to CSV |
| Architecture Diagram | `weblayout/public/architecture.html` | `http://127.0.0.1:4322/architecture.html` |
| PM View — Roles + Flow | `weblayout/public/roles.html` | `http://127.0.0.1:4322/roles.html` |
| Architecture Data | `weblayout/public/architecture.json` | Edit JSON → refresh diagram |
| Scoping Buddy | `/Users/feems/Desktop/scoping-buddy/public/index.html` | `http://127.0.0.1:4321/` — `node /Users/feems/Desktop/scoping-buddy/server.mjs` |

**Scoping Buddy rule:** If the user says "Run Scoping Buddy with these tasks," use the external Scoping Buddy app at `/Users/feems/Desktop/scoping-buddy` as-is. Create/send an approved-session JSON to `~/Library/Application Support/Scoping Buddy/inbox/`, optionally update `HANDOFF.md` and `.vibebuddy/SCOPING-LEARNINGS.md`, and do not modify Scoping Buddy code unless explicitly asked. Full template instruction lives in `.vibebuddy/HANDOFF-TEMPLATE.md`.

**Default project-work workflow with Scoping Buddy:**

1. Name the project outcome.
2. Break the work into concrete tasks.
3. Assign each task a task type: Approval, Spec Writing, Plan Writing, Template Promotion, Content Application, Handoff, or Verification.
4. Estimate each task in minutes.
5. Send the approved session payload to Scoping Buddy.
6. Work only the active Buddy tasks.
7. Record actual times in `.vibebuddy/SCOPING-LEARNINGS.md` when estimate tracking is active.
8. Update `HANDOFF.md` only for decisions, unfinished work, exact resume paths, and canonical file locations.

When writing future handoffs, include a PM task block with columns: `#`, `Task Type`, `Task`, `Estimate`, `Done When`, and `Target Files / Artifacts`. The reusable instruction lives in `.vibebuddy/HANDOFF-TEMPLATE.md`; the Scoping Buddy learning reference lives at `/Users/feems/Desktop/scoping-buddy/docs/product/task-type-learning-template.md`; the multi-step task-block reference lives at `/Users/feems/Desktop/scoping-buddy/docs/handoffs/focused-build-scope-template.md`. Do not read Scoping Buddy implementation files unless the task is to change or debug Scoping Buddy itself.

## Historical State (2026-05-27 — Session 15)

**Done this session:**
- `creating-learning-syntheses` skill created at `skills/creating-learning-syntheses/SKILL.md`
- `pipeline/SYNTHESIS-TEMPLATE.md` rebuilt to 13-section standard (Overview, Why This Matters, What You Need Before Starting, Key Terms, Summary, Worked Examples, Key Concepts, Common Confusions, Q&A, Try This, Connections, On-Chain Agent Payment Connection, Source)
- `templates/synthesis.mdx` rebuilt to match the same 13-section standard
- Writing standard and Q&A guidance embedded in template as comment block
- `lessons/rust-for-solana/lesson-1/` created — Lesson 1 renamed to "Rust Data Types and Variables"
  - `01-overview.md` — video framing, terms list, key questions
  - `02-synthesis.md` — full 13-section synthesis from Trevor Sullivan YouTube transcript
- `lessons/rust-for-solana/README.md` — Lesson 1 renamed and linked

**Key decisions made:**
- Synthesis serves two purposes: learning AND content creation source
- Overview page = what's covered, terms, key questions (uses instructor's own framing)
- Summary = teaches the content, not a recap of what the instructor did
- Q&A section = learner's ChatGPT research after watching, not recording questions (for YouTube tutorials)
- On-Chain Agent Payment Connection = its own section with real code, not just a bullet list
- "Why This Matters" ties each concept directly to Solana with a table
- Visual-first format throughout: tables, callout boxes, code with comments

**Historical next-session note from Session 15 — do not use as the active task unless the user asks:**

| # | Task | Owner |
|---|---|---|
| 1 | Watch Lesson 1 video → bring ChatGPT Q&A → Claude adds it to synthesis | **You** |
| 2 | Re-clean Lesson 5 Rust School transcript (socket error stopped it last session) | Claude |
| 3 | Consolidate templates — archive old Mintlify .mdx templates | Claude |
| 4 | Submit YouTube links for Rust for Solana lessons via intake form | **You** |

---

## Current Brainstorm / Scoping Note (2026-05-29)

**Status:** Study guide template is approved. Scoping Buddy is running at `http://127.0.0.1:4321` with a 60-minute card named **Promote education template system**.

**Scoping log:** `.vibebuddy/SCOPING-LEARNINGS.md`

**Scoping Buddy bug note:** On 2026-05-29, the external Scoping Buddy app was fixed so task updates can be loaded from the latest inbox JSON without filename hacks or browser-storage clearing. The launcher now checks `/api/inbox`.

**Approved direction:** Use one master education template guide for learning-page templates. Reuse existing templates first, optimize existing templates second, and create a new template only when a page type has a real new need.

**Completed tasks from the 60-minute Scoping Buddy card:**

Times below are manual actuals from the Codex run because the Scoping Buddy timer reset during debugging.

| # | Task Type | Task | Estimate | Actual | Artifact / Decision |
|---|---|---|---:|---:|---|
| 1 | Approval | Approve study guide template | 5m | ~5m | Approved `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md` |
| 2 | Spec Writing | Write education template system design | 15m | ~7m | `docs/superpowers/specs/2026-05-29-education-template-system-design.md` |
| 3 | Plan Writing | Write education template implementation plan | 10m | ~5m | `docs/superpowers/plans/2026-05-29-education-template-system-implementation.md` |
| 4 | Template Promotion | Create master education template guide | 15m | ~8m | `templates/EDUCATION-TEMPLATE-GUIDE.md` |
| 5 | Documentation | Create doc inventory and link from handoff | Unscoped | ~4m | `docs/DOC-INVENTORY.md`; linked near top of `HANDOFF.md` |

**Remaining tasks for Claude:**

Do not reread the full brainstorm. Use the exact sources and targets below.

| # | Task Type | Task | Estimate | Source | Target / Done When |
|---|---|---|---:|---|---|
| 1 | Content Application | Apply generated guides and promote study guide template | 25m | `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-school-lesson-2-v2.md`; `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-data-types-v2.md`; `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md` | Update `lessons/rust-school/session-2/04-learning-guide.md`; update/create `lessons/rust-for-solana/lesson-1/04-learning-guide.md`; update `templates/LEARNING-GUIDE-TEMPLATE.md` |
| 2 | Handoff | Update canonical template paths after content application | 5m | Build results from task 1 | `HANDOFF.md` says final canonical paths and confirms generated drafts were reused, not regenerated |

**Canonical docs for this work:**

- Doc inventory: `docs/DOC-INVENTORY.md`
- Master education template guide: `templates/EDUCATION-TEMPLATE-GUIDE.md`
- Spec: `docs/superpowers/specs/2026-05-29-education-template-system-design.md`
- Plan: `docs/superpowers/plans/2026-05-29-education-template-system-implementation.md`

**Immediate next task:** Claude should run the remaining Content Application task using the three source files listed above.

---

## Historical State (2026-05-22 — Session 14)

**Done this session:**
- Mintlify/Netlify dropped — GitHub is the permanent study platform
- All lesson content moved to `lessons/rust-school/` (sessions 1–5, full page set, numbered files)
- Mintlify artifacts archived to `_archive/mintlify/` (gitignored — gone from GitHub)
- `lessons/README.md` created — Learning Rust main landing page
- `lessons/rust-for-solana/README.md` created — 17-lesson course structure (lessons pending content)
- Rust School `README.md` updated — sessions table with correct page order per session
- Transcripts re-cleaned (full conversation, all speakers, errors fixed):
  - ✅ Lesson 1 — Introduction to Rust
  - ✅ Lesson 2 — Rust Basics
  - ✅ Lesson 3 — Ownership, Borrowing and Memory
  - ✅ Lesson 4 — Collections, Enums and Error Handling
  - ⏳ Lesson 5 — Structs and State Design (connection error mid-session — retry next session)
- Templates consolidation and HANDOFF update completed

**Lessons structure (as of Session 14):**
```
lessons/
├── README.md                    ← Learning Rust landing page
├── rust-school/
│   ├── README.md                ← Rust School landing
│   └── session-1 through 5/
│       Numbered files: 01-overview, 02-synthesis, 03-lesson,
│       04-learning-guide, 05-homework (sessions 2-5), 05/06-exercise, 06/07-notes
└── rust-for-solana/
    └── README.md                ← Landing + 17-lesson course map (lessons pending)
```

### Historical next-session note from Session 14 — do not use as the active task unless the user asks

| # | Task | Owner |
|---|---|---|
| 1 | Re-clean Lesson 5 transcript (socket error stopped it last session) | Claude |
| 2 | Consolidate templates — archive old Mintlify .mdx templates, rename `templates/Updated templates/` to `templates/current/` | Claude |
| 3 | Watch Session 5 recording → fill in `session-5/07-notes.md` | **You** |
| 4 | Submit YouTube links for Rust for Solana lessons via intake form | **You** |
| 7 | Once first Rust for Solana transcript exists: build lesson-01 pages | Claude |

---

## Historical State (2026-05-22 — Session 13)

**Done this session:**
- Synthesis pages created for all 5 sessions (`session-1` through `session-5`) — each has:
  - **Overview** — "What was covered in this session — quick version. Read this instead of watching the recording." + bullet list
  - **Summary** — 3–4 paragraph narrative of what happened in the recording
  - Q&A from students, Key concepts, Moments worth remembering, Connections
- `SYNTHESIS-TEMPLATE.txt` and `SYNTHESIS-TEMPLATE.md` updated to match new structure
- `templates/synthesis.mdx` created — site-facing MDX template
- `mint.json` updated — synthesis added to nav for all 5 sessions (order: index → lesson → synthesis → exercise → homework → learning-guide → notes)
- All pushed to GitHub — commit `eab46b8`

---

### ⚠️ Live Site Problem — Inner Pages Not Loading

**What the screenshot shows:** The landing page at `https://buddyteach.netlify.app/` loads correctly — nav, logo, "Welcome to Buddy Tech" content all render fine.

**What's broken:** Navigating to any inner page (e.g. `https://buddyteach.netlify.app/docs/learn-rust/rust-school`) does not show the page — it redirects back to the home page.

**Root cause diagnosis:**

Mintlify's `npx mintlify export` produces a Next.js SPA — one `index.html` plus `_next/static/` JS bundles. There are no per-route HTML files (no `dist/docs/learn-rust/rust-school/index.html`). All routing happens client-side.

The `netlify.toml` redirect rule (`/* → /index.html 200`) is working correctly — it serves `index.html` for all paths. The SPA loads. But Mintlify's internal Next.js router then redirects to home for deep URLs.

**Why:** Mintlify's exported app may be loading its JS assets from absolute paths pointing to Mintlify's own CDN instead of the current domain. If the route-handling JS bundles fail to load from the correct location, the app can't resolve the page and falls back to home.

**Investigation needed (two checks, ~10 minutes):**

| # | Check | How | What to look for |
|---|---|---|---|
| 1 | Confirm build command is running from `netlify.toml` | Netlify dashboard → Deploys → latest deploy → View log → search "Build command" | Should show `npx mintlify export && unzip -o export.zip` — NOT the old `unzip export.zip -d dist` |
| 2 | Inspect the `index.html` asset paths | In browser at `https://buddyteach.netlify.app/`, right-click → View Page Source → look at `<script src="...">` and `<link href="...">` tags | Are they relative (`/_next/static/...`) or absolute (`https://mintlify.com/...` or `https://me-1a3586ed.mintlify.app/...`)? |

---

### Fix Plan — Inner Pages (scoped, in order)

**Fix 1 — Confirm netlify.toml build command is active (you, ~5 min)**

Go to Netlify dashboard → Deploys → latest build log. Confirm the build ran `npx mintlify export && unzip -o export.zip`. If it still shows the old command (`unzip export.zip -d dist`), go to Site Settings → Build & deploy → Build settings → manually update the build command, then trigger a new deploy.

**Fix 2 — Copy `_redirects` into dist as part of the build (Claude, ~5 min)**

As a belt-and-suspenders fix, update the build command to also write a `_redirects` file directly into `dist/` after export. Netlify gives `_redirects` inside the publish directory higher priority than `netlify.toml` rules. Update `netlify.toml`:

```toml
[build]
  command = "npx mintlify export && unzip -o export.zip && echo '/* /index.html 200' > dist/_redirects"
  publish = "dist"
```

**Fix 3 — Check asset paths in the exported `index.html` (investigate, ~10 min)**

If Fix 1 + Fix 2 don't resolve it, the issue is Mintlify embedding absolute CDN paths in the export. To check: after a successful build, look inside `dist/index.html`. If `<script>` tags point to `https://mintlify.com/` or `https://me-1a3586ed.mintlify.app/`, the JS bundles are loading from Mintlify's servers, not from Netlify. The route-handling code lives in those bundles — if they load stale/different data they'll route to home.

**Fix 3a — If asset paths are absolute (workaround):**
This is a Mintlify export limitation. Options:
- Open source workaround: after `unzip`, run a `sed` command to rewrite absolute paths to relative ones in `index.html`
- Or: investigate whether `mintlify export` accepts a `--base-url` flag

**Fix 4 — Fallback: use Mintlify's own hosted URL as primary (last resort)**

If Mintlify's export does not support hosting on external platforms with deep-link routing, the fallback is to use `https://me-1a3586ed.mintlify.app` as the primary URL and point `buddyteach.netlify.app` to redirect to it. This keeps Netlify as the entry point but uses Mintlify's hosting for content. Not ideal, but it works.

**Do Fix 1 and Fix 2 first. If those don't work, report back what you see in the asset paths (Fix 3 check).**

---

### Historical next-session note from Session 13 — do not use as the active task unless the user asks

| # | Task | Owner |
|---|---|---|
| 1 | Netlify dashboard → Deploys → latest build log → confirm build command is `npx mintlify export && unzip -o export.zip` | **You** |
| 2 | If build command is wrong: Site Settings → Build & deploy → update command → trigger redeploy | **You** |
| 3 | Update `netlify.toml` to add `_redirects` copy step to build command | Claude |
| 4 | Confirm inner pages load after redeploy | **You** |
| 5 | If still broken: View Page Source at `https://buddyteach.netlify.app/` → check `<script src="...">` paths → report back to Claude | **You** |
| 6 | Watch Session 5 recording → fill in `session-5/notes.mdx` | **You** |

---

## Historical State (2026-05-22 — Session 12)

**Done this session:**
- Session 5 pages created: `lesson.mdx`, `homework.mdx`, `learning-guide.mdx`, `index.mdx` — Structs, impl Blocks & State Design
- `notes.mdx` added to all 5 sessions — lesson feedback log, common questions, lesson verdict
- **Rust School Recap section** added to all 5 `learning-guide.mdx` pages — 5 fields to submit to Rust School: What I Learned, Code Snippets, Screenshots, Challenges, Insights
- Rust School landing page rebuilt — full course overview, all 5 sessions with outcomes, page-type explainer table
- Templates reorganised into subfolders: `Updated templates/mintlify/`, `social/`, `dev/`
- `notes-template.txt` + `TEMPLATE-INVENTORY.md` created
- Green colour scheme applied (`#16A34A`), logo added (`logo/logo.png` — transparent orange fish), favicon created
- All pushed to GitHub — latest commit `d47aae2`

**Hosting — Netlify (live at `https://buddyteach.netlify.app/`):**
- Connected to GitHub repo `1feems/buddy-tech` → auto-deploys on push
- Framework builds MDX → static site → deployed to Netlify
- Publish directory: `dist`

**Netlify build — ⚠️ fix needed in dashboard:**
- Current broken command: `npx mintlify export && unzip export.zip -d dist`
- Root cause: the ZIP already contains a `dist/` folder. Adding `-d dist` creates `dist/dist/` (wrong path). Also `unzip` prompts for overwrite in CI → EOF crash → exit code 2.
- **Fix (update in Netlify dashboard):** `npx mintlify export && unzip -o export.zip`
  - `-o` skips overwrite prompts
  - No `-d dist` lets ZIP extract its own `dist/` to the right path
- Once build succeeds → inner pages will work (redirect rule in `netlify.toml` handles SPA routing)

**`netlify.toml` (committed at `48fe477`):**
- Contains `[[redirects]] /* → /index.html 200` — fixes inner page 404s once build succeeds
- Do not remove this file

**Offline/local preview:**
- `export-site/` folder — double-click `Start Docs.command` to open at `localhost:3000`
- Rebuild: framework export → unzip into `export-site/`

**Per-session page structure (current):**
```
session-N/
├── index.mdx          session landing
├── lesson.mdx         full lesson content
├── synthesis.mdx      ✅ all 5 sessions — overview + summary + Q&A
├── exercise.mdx       ✅ all 5 sessions — built from lesson content
├── homework.mdx       step-by-step project (sessions 2–5)
├── learning-guide.mdx student fill-in + Rust School Recap
└── notes.mdx          internal feedback log
```

**Historical next-session note — do not use as the active task unless the user asks:**

| # | Task | Owner |
|---|---|---|
| 1 | In Netlify dashboard → Build settings → change build command to `npx mintlify export && unzip -o export.zip` → trigger redeploy | **You** |
| 2 | Confirm `https://buddyteach.netlify.app/docs/learn-rust/rust-school/index` loads (not 404) | **You** |
| 3 | Watch Session 5 recording → fill in `session-5/notes.mdx` | **You** |
| 4 | Tell Claude "Update Session 5 lesson based on my notes" → Claude patches `lesson.mdx` | Claude |
| 5 | Build `exercise.mdx` for all 5 sessions | Claude |

---

## Historical State (2026-05-20 — Session 11)

**Done this session (Session 11):**
- All 4 `lesson.mdx` pages fully rebuilt using updated template (Overview, Why This Matters, Core Concept, Mental Model, Key Concepts, Syntax Breakdown, Common Mistakes, Solana Relevance, Vocabulary, Connection to Future Lessons). Content sourced from cleaned transcripts.
- `homework.mdx` created for sessions 2, 3, and 4 — step-by-step breakdown with starter code, debugging hints, Solana connection, and a code paste spot for Claude review.
- `learning-guide.mdx` created for all 4 sessions — student fill-in page with contextual hints per section + **Lesson Feedback** section at the top for flagging AI content issues after watching the recording.
- `mint.json` updated — exercise pages replaced with homework + learning-guide per session (4 pages per session: landing, lesson, homework, learning-guide). Session 1 has no homework (none was assigned).
- Old `exercise.mdx` files archived to `_archive/session-pages/`.
- Old `lesson-synthesis.mdx` template archived — replaced by `templates/Updated tempaltes/`.
- Sessions Inventory Overview text added to all 4 session `index.mdx` landing pages.
- All changes pushed to GitHub — commit `ae1e8df`.

**Per-session page structure (current):**
```
session-N/
├── index.mdx          landing page — overview from Sessions Inventory
├── lesson.mdx         full lesson — rebuilt from updated template + transcript
├── homework.mdx       step-by-step homework (sessions 2–4 only)
└── learning-guide.mdx student fill-in with hints + lesson feedback section
```

**Lesson Feedback workflow:**
- Student watches recording → reads lesson page → fills in Lesson Feedback section at top of learning-guide.mdx
- Tells Claude: "Update Session [N] lesson based on my feedback" → Claude patches lesson.mdx

**Historical next-session note — do not use as the active task unless the user asks:**

| # | Task | Owner |
|---|---|---|
| 1 | Connect GitHub repo to Mintlify — dashboard.mintlify.com → Settings → GitHub → connect `1feems/buddy-tech` → main branch | **You** ← do this first |
| 2 | Open **https://me-1a3586ed.mintlify.app** — confirm content is live | **You** |
| 2 | Fill in Lesson Feedback section in `session-1/learning-guide.mdx` with anything the recording covered that the lesson page missed | **You** |
| 3 | Tell Claude: "Update Session 1 lesson based on my feedback" — Claude patches lesson.mdx | Claude |
| 4 | Repeat for sessions 2–4 at your own pace | **You** + Claude |
| 6 | Update `roles.html` + `architecture.html` to current architecture | Claude |

**Previous current state (2026-05-20 — Session 10)

**Done this session (Session 10):**
- Rust School transcript cleanup completed for **Lesson 1–4**. Raw transcript/source files are preserved in `pipeline/transcripts/rust-school/Archive/`; cleaned course-only transcript files are in `pipeline/transcripts/rust-school/cleaned/`.
- Cleaned transcripts created:
  - `pipeline/transcripts/rust-school/cleaned/lesson-1-introduction-to-rust.txt`
  - `pipeline/transcripts/rust-school/cleaned/lesson-2-rust-basics.txt`
  - `pipeline/transcripts/rust-school/cleaned/lesson-3-ownership-borrowing-lifetimes.txt`
  - `pipeline/transcripts/rust-school/cleaned/lesson-4-rust-collections-errors.txt`
- Conversational filler, audio checks, waiting-room chatter, and sign-offs were removed conservatively. Course explanations, questions, homework, exercises, and relevant links were kept.
- `pipeline/transcripts/rust-school/Sessions Inventory.txt` rebuilt into a clean lesson-page style format:
  - Overview
  - Topics Covered
  - Key Concepts
  - Homework
  - Homework Explanation
  - Exercises
  - Key Takeaways
  - Relevant Links
  - Cleaned Transcript
  - Notes
- Plain-text template viewing folder created at `templates/tempaltestxt/`.
- `.txt` copies of templates were added to `templates/tempaltestxt/`, including `Sessions-Inventory.txt`.
- Existing template `.txt` companions were also created beside several original template files for easier viewing.

**Important naming note:**

**Previous current state (2026-05-20 — Session 9):**

**Done this session (Session 9):**
- Sessions 2–4 `lesson.mdx` pages written using lesson-synthesis template. Topics, code examples, Solana connections, and homework/challenge exercises filled in. Cleaned Lesson 2–4 transcripts now exist and can be used to replace any remaining `📼` placeholders.
- `docs/index.mdx` — Mintlify home page created (was missing, site wouldn't render without it).
- `mint.json` — updated to include home page + lesson pages for sessions 2–4.
- `workflow-status.md` + `kanban-local.md` — updated from Session 4 state to current reality.
- `step-completion-log.md` — all Sessions 7+8 architecture phases logged.
- Mintlify site is live: **https://me-1a3586ed.mintlify.app**
- Mintlify MCP configured in VS Code — restart Claude Code to connect automatically.

**Also done this session:**
- `weblayout/public/youtube-links.html` — dedicated page for managing YouTube links for all 16 Learning Rust for Solana lessons + Rust School transcript paste interface.
- `weblayout/lessons.json` — pre-populated with all 16 lesson titles and phases.
- `weblayout/server.mjs` — 5 new endpoints: GET/PATCH `/api/lessons/:id`, POST `/api/lessons/:id/pull-transcript`, GET+POST `/api/rust-school/:n/transcript`.
- Mintlify MCP configured in VS Code (restart Claude Code to connect).

**Identified gaps (next session work):**
- Use cleaned Rust School Lesson 1–4 transcripts to refresh any generated `lesson.mdx` pages that still contain recording-placeholder language.
- `WORKFLOW.md` — no session workflow doc exists. Need to document: session start → scoping buddy → work → end-of-session push.
- User journey + pipeline docs need a home — add as Mintlify pages or update HTML tools.
- Mintlify site `/mcp` routing issue — investigate and fix after MCP connects.

**Previous session (Session 8) — all 9 build plan phases executed:**
- **Phase 1** — `docs/`, `content/`, transcript folders created.
- **Phase 2** — `lesson-synthesis.mdx` and `lesson-landing.mdx` updated to MDX.
- **Phase 3** — 5 new templates written.
- **Phase 4** — Rust School session 1–4 docs created (index + exercise per session; session 1 lesson from transcript).
- **Phase 5** — 5 landing pages written.
- **Phase 6** — `pipeline/generate.mjs` built. Intake form transcript_status fix.
- **Phase 7** — `mint.json` nav config.
- **Phase 8** — `ARCHITECTURE.md` fully rewritten.
- **Phase 9** — Handoff docs updated.

**Previous session (Session 7):**
- Architecture redesign designed, spec written, build plan created — 9 phases with checkbox tasks.
- Pipeline redesigned as course-agnostic, multi-output — one transcript → lesson, YouTube script, Instagram, article.
- Course hierarchy locked. Template inventory defined (7 total).
- `pipeline/PIPELINE.md`, `pipeline/pull-transcript.mjs` committed.
- Transcript folder renamed: `Rust School /` → `rust-school/`.
- `ENGINEERING-HANDOFF.md` fully rewritten.

**Done previously (Session 6):**
- Rust School landing page rebuilt — welcome text + sessions table with topic + link per session.
- Templates moved up — 📝 Source Template + 📚 Class Template now live under Learning Rust for Solana (not Rust School). Generic, apply to any course.
- Intake form upgraded — YouTube URL auto-fills title, type, and what-is-it via server-side oEmbed + page scrape. Review step added before submit.
- `sources.html` created — local sources preview page at `http://127.0.0.1:4322/sources.html`.
- `GET /api/sources` + `/api/youtube-meta` endpoints added to weblayout server.
- YouTube links for Rust + Solana lessons pending — user will submit Lessons 1 and 2 sources next session via intake form.

**Done previously (Session 5):**
- `sources.csv` — clean slate, 2 rows (Solana general + Rust school class). Old `youtube-sources.csv` archived.
- GitHub repo live — private: https://github.com/1feems/buddy-tech. Push at session end.
- Full repo cleanup — `weblayou/` archived, stray files archived, `rust.rtf` moved to `rust/`.
- `pipeline/` folder — `transcripts/` + `synthesis/` + `SYNTHESIS-TEMPLATE.md`. Tool-agnostic assets.
- `templates/` folder — `LESSON-TEMPLATE.md`, `LEARNING-GUIDE-TEMPLATE.md`, `PROMPT.md` moved from root.
- `lessons/rust-school/` folder — local markdown docs for sessions 1–4 written.
- AI Development Governance added to `CLAUDE.md` + `ENGINEERING-HANDOFF.md`.
- `rust school lessons.rtf` found at root — converted, moved to `rust/`. Outline saved to `pipeline/transcripts/`.
- Session 1 transcript pasted (Loom) — saved to `pipeline/transcripts/Rust School/session-1-transcript.txt`.
- Source + Class pages rebuilt using correct templates — LESSON-SUMMARY-TEMPLATE (Source) + LESSON-PLAN-TEMPLATE (Class).
- Templates saved to `templates/LESSON-SUMMARY-TEMPLATE.md` + `templates/LESSON-PLAN-TEMPLATE.md`. RTF originals archived.
- Pipeline rule established — **no content without transcript**. INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED.

**Done previously (Session 4):**
- `COURSE.md` + `OUTLINE.md` merged — OUTLINE.md archived. COURSE.md is canonical (16 lessons, code examples).
- `CONTEXT.md` folded into HANDOFF.md — archived. HANDOFF.md is now the single source of truth.
- YouTube URL table removed from HANDOFF.md — pointer to `youtube-sources.csv` instead.
- Git repo initialized — `.gitignore` added, initial commit 693ddfd (40 files).
- `roles.html` built — combined PM view: status bar, data flow diagram, role cards, tools list.

**Done previously (Session 3):**
- Full repo audit completed — duplicates, dead code, naming issues, drift risks identified
- `_archive/` folder created
- Root `architecture.html` archived — `weblayout/public/architecture.html` is now canonical
- Duplicate `scoping-buddy/workflow-status.md` archived
- Engineering handoff template created at `.vibebuddy/HANDOFF-TEMPLATE.md`

**Done previously (Session 2):**
- Sources database built in Development — schema matches intake form exactly
- Project Build Board cleaned — done tasks marked Done, noise removed
- Project Scope → Kanban with 6 phase cards
- AI Tooling restructured — Articles + Scripts & Output sub-pages added
- Architecture diagram built — `weblayout/public/architecture.html`
- HANDOFF.md rewritten clean

---

## Repo Cleanup Checklist

- [x] **1. Merge COURSE.md + OUTLINE.md** — done 2026-05-19. OUTLINE.md archived. COURSE.md canonical.
- [x] **2. Merge CONTEXT.md into HANDOFF.md** — done 2026-05-19. CONTEXT.md archived.
- [x] **3. Consolidate YouTube source tracking** — done 2026-05-19. Table removed. Points to `youtube-sources.csv`.
- [x] **4. Kill duplicate workflow-status** — done 2026-05-18. `scoping-buddy/workflow-status.md` archived.
- [x] **5. Archive root architecture.html** — done 2026-05-18. Weblayout version is canonical.
- [x] **6. Move rust.rtf** — done 2026-05-19. Moved to `rust/rust.rtf` with source PDFs.
- [x] **8. Add startup docs** — done 2026-05-19. `weblayout/README.md` + `scoping-buddy/README.md` with start command + port.
- [x] **9. Initialize git repo** — done 2026-05-19. Initial commit 693ddfd. `.gitignore` in place.

---

**Historical next-session note — do not use as the active task unless the user asks:**

| # | Task | Owner |
|---|---|---|
| 1 | Restart Claude Code — Mintlify MCP connects automatically | **You** ← do this now |
| 2 | Restart `node weblayout/server.mjs` to pick up new endpoints | **You** |
| 3 | Open `http://127.0.0.1:4322/youtube-links.html` → add YouTube URLs for lessons | **You** |
| 4 | Fix Mintlify site `/mcp` routing issue | Claude (needs MCP) |
| 5 | Build `WORKFLOW.md` — session workflow + scoping buddy flow | Claude |
| 6 | Update `roles.html` + `architecture.html` to new architecture | Claude |
| 7 | Add user journey + pipeline as Mintlify pages | Claude |
| 8 | Use cleaned Rust School Lesson 1–4 transcripts to refresh any placeholder-heavy lesson pages | Claude |

**Hard rule — pipeline gate:**
No content without transcript. No lesson without approved previous lesson.
Pipeline = INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED.

**Parked (don't touch yet):**
- Instagram caption template
- YouTube weekly summary template
- Voice tutor (Phase 4)
- Phase 2 Solana lessons (9–16)

---

## Writing Standard

- **Reading level:** 10th grade — plain English, no jargon without defining it
- **Tone:** Smart friend explaining over coffee, never academic
- **Source:** YouTube/video transcript is primary. rust.rtf is backup only.
- **Lesson structure:** 2 concepts per lesson, analogy + what it is + Solana connection

---

## Sources (Phase 1)

Local reference: `sources.csv` — do not duplicate here.
Two sources coming from user:
1. Solana general — Rust context (link TBD)
2. Rust school class — personal class link (link TBD)

These two sources feed all 16 lessons. Lesson mapping happens when content is generated from transcripts.
