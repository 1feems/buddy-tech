# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## What This Is

**Buddy Tech** is a personal learning tool for a non-technical founder learning Rust (and later Solana).

**Core loop:**
1. Drop a link into the intake form (`weblayout/public/index.html`)
2. Form POSTs directly to Supabase `sources` table — no paste step, no Claude needed for intake
3. Hermes queries Supabase for unprocessed sources → pulls transcript → writes back to `sources.transcript`
4. Hermes-generated scripts/summaries → written to Supabase `content` table
5. Claude queries Supabase `content` → writes lesson pages to Notion

> **Data layer is Supabase, not Notion.** Notion Sources DB is being retired. See Supabase Schema section.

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
| PM + Lesson Creator | Claude (Claude Code) | Query Supabase for processed content · write lesson pages to Notion · manage workspace | Lesson pages · clean Notion · updated docs |
| Source Researcher | Hermes | Query Supabase for unprocessed sources · pull transcripts · write back to Supabase | Transcripts in `sources.transcript` · scripts/summaries in `content` table |
| Platform Developer | Codex | Build tools · Rust exercises · Solana programs | Working software · coded exercises |
| Data Layer | Supabase | Store all sources, transcripts, scripts, summaries | Queryable tables — `sources` + `content` |
| Study Environment | Notion | Host lesson pages · Kanban boards · session recaps | Lessons to study · progress tracking |
| Session Scope Manager | VibeBuddy | Read Kanban · set 2hr focus block | Scoped session · one card at a time |

---

## Notion Workspace

**Home:** https://www.notion.so/Buddy-Tech-3644d68c3567800c98a8c2948011eca4

```
Buddy Tech
├── 🛠️ Development
│   ├── Project Build Board      Kanban — active build tasks
│   ├── Project Scope — Phases   Kanban — 6 phases tracked
│   ├── Sources                  Master intake DB — all links go here first
│   ├── Architecture             Roles & system flowchart (live HTML + JSON)
│   ├── PRD — Product Requirements
│   ├── Design Doc — System Architecture
│   ├── Architecture — Roles & Workflow
│   ├── Session Recaps
│   └── 🗄️ _archive              Stale pages moved here
├── 🦀 Learning Rust for Solana
│   ├── 📝 Source Template       Generic — applies to any course
│   ├── 📚 Class Template        Generic — applies to any course
│   ├── Phase 1 — Rust Fundamentals (Lessons 1–8)
│   ├── Lesson 1 — Setup + Variables  (shell, content pending)
│   ├── Production Board         Kanban — 17 lesson slots
│   ├── YouTube Link Portal      Lesson YouTube links (pending from user)
│   ├── Rust + Solana — Sources  Source DB
│   └── 🏫 Rust School
│       ├── Session/Lesson 1 — Introduction to Rust  ✅ pages built, cleaned transcript ✅
│       │   ├── Source — Session 1
│       │   ├── Class — Session 1
│       │   └── Learning Notes — Session 1
│       ├── Session/Lesson 2 — Rust Basics      ✅ cleaned transcript ✅
│       │   ├── Source — Session 2
│       │   ├── Class — Session 2
│       │   └── Learning Notes — Session 2
│       ├── Session/Lesson 3 — Ownership, Borrowing & Lifetimes  ✅ cleaned transcript ✅
│       │   ├── Source — Session 3
│       │   ├── Class — Session 3
│       │   └── Learning Notes — Session 3
│       └── Session/Lesson 4 — Collections & Types  ✅ cleaned transcript ✅
│           ├── Source — Session 4
│           ├── Class — Session 4
│           └── Learning Notes — Session 4
└── 🤖 AI Tooling
    ├── ✍️ Articles
    ├── 🎬 Scripts & Output
    └── AI Tooling — Sources     Source DB
```

---

## Local Tools

All three pages served by the same server: `node weblayout/server.mjs` (port 4322).

| Tool | Path | URL |
|---|---|---|
| Intake Form + Sources Preview | `weblayout/public/index.html` | `http://127.0.0.1:4322` — paste URL → auto-fills title/type/description → Review → Submit to CSV |
| Architecture Diagram | `weblayout/public/architecture.html` | `http://127.0.0.1:4322/architecture.html` |
| PM View — Roles + Flow | `weblayout/public/roles.html` | `http://127.0.0.1:4322/roles.html` |
| Architecture Data | `weblayout/public/architecture.json` | Edit JSON → refresh diagram |
| Scoping Buddy | `scoping-buddy/public/index.html` | `http://127.0.0.1:4321/` — `node scoping-buddy/server.mjs` |

---

## Supabase Schema

> Supabase is the data layer. Notion Sources DB is being retired next session.

**`sources` table** — one row per source, Hermes writes transcript back to this row

| Column | Type | Notes |
|---|---|---|
| id | uuid | auto |
| url | text | required |
| title | text | |
| type | text | YouTube Video · Article · PDF · X Post |
| course | text | Rust + Solana · AI Tooling |
| lesson | text | Lesson 1–16 · General |
| what_is_it | text | |
| content_tags | text[] | Lesson Plan · Explainer · Exercise · Term Library |
| notes | text | |
| transcript | text | Hermes writes raw transcript here |
| transcript_status | text | Not Pulled · Pulled · Failed |
| added_at | timestamp | auto |

**`content` table** — scripts, summaries, lesson notes generated from a source

| Column | Type | Notes |
|---|---|---|
| id | uuid | auto |
| source_id | uuid | FK → sources.id |
| content_type | text | summary · script · lesson_notes |
| course | text | Rust + Solana · AI Tooling |
| lesson | text | Lesson 1–16 |
| body | text | generated text |
| created_at | timestamp | auto |

**Connection:**
- Project URL: `https://sjpocroqycxdcwunuxch.supabase.co`
- Anon key: `sb_publishable_wQiZcW0nuUFXNqdXKokVdA_FDmCiW0W`

**Schema lives in:** `supabase/migrations/20260519000000_init.sql`
To create tables on the remote DB: `cd` into buddy tech and run `supabase db push`

---

## Notion Sources DB ⚠️ Retiring

**ID:** 650738cadec547a1a905b631ce68d32d — being replaced by Supabase `sources` table.
Intake form already updated to POST to Supabase — blocked only on `supabase db push`.
Once tables exist and intake form is confirmed working → archive this DB page.

---

## Current State (2026-05-27 — Session 15)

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

**Next session — start here (Session 16):**

| # | Task | Owner |
|---|---|---|
| 1 | Watch Lesson 1 video → bring ChatGPT Q&A → Claude adds it to synthesis | **You** |
| 2 | Re-clean Lesson 5 Rust School transcript (socket error stopped it last session) | Claude |
| 3 | Consolidate templates — archive old Mintlify .mdx templates | Claude |
| 4 | `npx supabase db push` — still blocking Hermes and intake form | **You** |
| 5 | Submit YouTube links for Rust for Solana lessons via intake form | **You** |

---

## Current State (2026-05-22 — Session 14)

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

### Next session — start here (Session 15)

| # | Task | Owner |
|---|---|---|
| 1 | Re-clean Lesson 5 transcript (socket error stopped it last session) | Claude |
| 2 | Consolidate templates — archive old Mintlify .mdx templates, rename `templates/Updated templates/` to `templates/current/` | Claude |
| 3 | Watch Session 5 recording → fill in `session-5/07-notes.md` | **You** |
| 4 | Submit YouTube links for Rust for Solana lessons via intake form | **You** |
| 5 | `npx supabase db push` — still blocking Hermes and intake form | **You** |
| 6 | Once Supabase tables exist: confirm intake form POSTs correctly | **You** |
| 7 | Once first Rust for Solana transcript exists: build lesson-01 pages | Claude |

---

## Current State (2026-05-22 — Session 13)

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

### Next session — start here (Session 14)

| # | Task | Owner |
|---|---|---|
| 1 | Netlify dashboard → Deploys → latest build log → confirm build command is `npx mintlify export && unzip -o export.zip` | **You** |
| 2 | If build command is wrong: Site Settings → Build & deploy → update command → trigger redeploy | **You** |
| 3 | Update `netlify.toml` to add `_redirects` copy step to build command | Claude |
| 4 | Confirm inner pages load after redeploy | **You** |
| 5 | If still broken: View Page Source at `https://buddyteach.netlify.app/` → check `<script src="...">` paths → report back to Claude | **You** |
| 6 | Watch Session 5 recording → fill in `session-5/notes.mdx` | **You** |
| 7 | `npx supabase db push` — still blocking Hermes and intake form | **You** |

---

## Current State (2026-05-22 — Session 12)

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

**Next session — start here:**

| # | Task | Owner |
|---|---|---|
| 1 | In Netlify dashboard → Build settings → change build command to `npx mintlify export && unzip -o export.zip` → trigger redeploy | **You** |
| 2 | Confirm `https://buddyteach.netlify.app/docs/learn-rust/rust-school/index` loads (not 404) | **You** |
| 3 | Watch Session 5 recording → fill in `session-5/notes.mdx` | **You** |
| 4 | Tell Claude "Update Session 5 lesson based on my notes" → Claude patches `lesson.mdx` | Claude |
| 5 | Build `exercise.mdx` for all 5 sessions | Claude |
| 6 | `npx supabase db push` — still blocking Hermes and intake form | **You** |

---

## Current State (2026-05-20 — Session 11)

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

**Next session — start here (in order):**

| # | Task | Owner |
|---|---|---|
| 1 | Connect GitHub repo to Mintlify — dashboard.mintlify.com → Settings → GitHub → connect `1feems/buddy-tech` → main branch | **You** ← do this first |
| 2 | Open **https://me-1a3586ed.mintlify.app** — confirm content is live | **You** |
| 2 | Fill in Lesson Feedback section in `session-1/learning-guide.mdx` with anything the recording covered that the lesson page missed | **You** |
| 3 | Tell Claude: "Update Session 1 lesson based on my feedback" — Claude patches lesson.mdx | Claude |
| 4 | Repeat for sessions 2–4 at your own pace | **You** + Claude |
| 5 | `npx supabase db push` — still blocking Hermes and intake form | **You** |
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
- Rust School items are now treated locally as **Lesson 1–4** in the cleaned transcript/inventory workflow, even if older docs or Notion pages still say Session 1–4.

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
- `roles.html` + `architecture.html` — still show old Notion-based architecture. Need updating.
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
- Replacing Notion with Mintlify — `docs/` folder is the new study layer, read by Mintlify from GitHub.
- Pipeline redesigned as course-agnostic, multi-output — one transcript → lesson, YouTube script, Instagram, article.
- Course hierarchy locked. Template inventory defined (7 total).
- `pipeline/PIPELINE.md`, `pipeline/pull-transcript.mjs` committed.
- Transcript folder renamed: `Rust School /` → `rust-school/`.
- `ENGINEERING-HANDOFF.md` fully rewritten.

**Done previously (Session 6):**
- Two-course structure clarified — Rust School (Sessions 1–4, class recordings) vs Learning Rust for Solana (17-lesson YouTube course). Separate Notion sections, separate pipelines.
- Rust School landing page rebuilt — welcome text + sessions table with topic + link per session.
- Sessions 2, 3, 4 landing pages created in Notion — each with Source, Class, Learning Notes sub-pages. Recording links pre-filled. Content pending transcripts.
- Templates moved up — 📝 Source Template + 📚 Class Template now live under Learning Rust for Solana (not Rust School). Generic, apply to any course.
- Lesson order corrected by Rust engineer review — 17 lessons. Ownership moved to Lesson 4 (from 7). Traits added as Lesson 7 (new). Notion progress checklist updated.
- Stale Notion task pages archived — 3 old task pages moved to 🗄️ _archive under Buddy Tech.
- Intake form upgraded — YouTube URL auto-fills title, type, and what-is-it via server-side oEmbed + page scrape. Review step added before submit.
- `sources.html` created — local sources preview page at `http://127.0.0.1:4322/sources.html`.
- `GET /api/sources` + `/api/youtube-meta` endpoints added to weblayout server.
- YouTube links for Rust + Solana lessons pending — user will submit Lessons 1 and 2 sources next session via intake form.

**Done previously (Session 5):**
- `sources.csv` — clean slate, 2 rows (Solana general + Rust school class). Old `youtube-sources.csv` archived.
- GitHub repo live — private: https://github.com/1feems/buddy-tech. Push at session end.
- Items 10 + 12 deferred — `supabase db push` and Notion Sources DB retirement parked.
- Full repo cleanup — `weblayou/` archived, stray files archived, `rust.rtf` moved to `rust/`.
- `pipeline/` folder — `transcripts/` + `synthesis/` + `SYNTHESIS-TEMPLATE.md`. Tool-agnostic assets.
- `templates/` folder — `LESSON-TEMPLATE.md`, `LEARNING-GUIDE-TEMPLATE.md`, `PROMPT.md` moved from root.
- `lessons/rust-school/` folder — local markdown docs for sessions 1–4 written.
- AI Development Governance added to `CLAUDE.md` + `ENGINEERING-HANDOFF.md`.
- Intake form fixed — POSTs to local `/api/sources` → writes to `sources.csv`. No Supabase needed until db push.
- `rust school lessons.rtf` found at root — converted, moved to `rust/`. Outline saved to `pipeline/transcripts/`.
- Session 1 Notion pages created — parent + 3 sub-pages (Source, Class, Learning Notes) under 🏫 Rust School.
- Session 1 transcript pasted (Loom) — saved to `pipeline/transcripts/Rust School/session-1-transcript.txt`.
- Source + Class pages rebuilt using correct templates — LESSON-SUMMARY-TEMPLATE (Source) + LESSON-PLAN-TEMPLATE (Class).
- Templates saved to `templates/LESSON-SUMMARY-TEMPLATE.md` + `templates/LESSON-PLAN-TEMPLATE.md`. RTF originals archived.
- Pipeline rule established — **no content without transcript**. INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED.

**Done previously (Session 4):**
- `kanban-local.md` — local Kanban mirror built. Fetch Notion once per session start, push at end.
- `COURSE.md` + `OUTLINE.md` merged — OUTLINE.md archived. COURSE.md is canonical (16 lessons, code examples).
- `CONTEXT.md` folded into HANDOFF.md — archived. HANDOFF.md is now the single source of truth.
- YouTube URL table removed from HANDOFF.md — pointer to `youtube-sources.csv` instead.
- Git repo initialized — `.gitignore` added, initial commit 693ddfd (40 files).
- Intake form → now POSTs to Supabase `sources` table. No more paste-to-Claude step.
- `roles.html` built — combined PM view: status bar, data flow diagram, role cards, tools list.
- Notion Quick Links updated — all 3 HTML tools listed with correct URLs + server commands.
- Session 4 recap written to Notion Session Recaps page.
- 3 Done Kanban cards added: COURSE merge, git init, intake form → Supabase.

**Done previously (Session 3):**
- Full repo audit completed — duplicates, dead code, naming issues, drift risks identified
- `_archive/` folder created
- Root `architecture.html` archived — `weblayout/public/architecture.html` is now canonical
- Duplicate `scoping-buddy/workflow-status.md` archived
- Architecture finalized: Supabase as data layer, Git for code/instructions, Notion for study content + Kanbans
- Supabase schema designed + migration written: `sources` table + `content` table
- Engineering handoff template created at `.vibebuddy/HANDOFF-TEMPLATE.md`

**Done previously (Session 2):**
- Notion workspace reorganized — 3 clean sections: Development, Rust for Solana, AI Tooling
- Sources database built in Development — schema matches intake form exactly
- Project Build Board cleaned — done tasks marked Done, noise removed
- Project Scope → Kanban with 6 phase cards
- AI Tooling restructured — Articles + Scripts & Output sub-pages added
- Architecture diagram built — `weblayout/public/architecture.html`
- HANDOFF.md rewritten clean
- Rust School page created in Notion under Learning Rust for Solana

---

## Repo Cleanup Checklist

- [x] **1. Merge COURSE.md + OUTLINE.md** — done 2026-05-19. OUTLINE.md archived. COURSE.md canonical.
- [x] **2. Merge CONTEXT.md into HANDOFF.md** — done 2026-05-19. CONTEXT.md archived.
- [x] **3. Consolidate YouTube source tracking** — done 2026-05-19. Table removed. Points to `youtube-sources.csv`.
- [x] **4. Kill duplicate workflow-status** — done 2026-05-18. `scoping-buddy/workflow-status.md` archived.
- [x] **5. Archive root architecture.html** — done 2026-05-18. Weblayout version is canonical.
- [x] **6. Move rust.rtf** — done 2026-05-19. Moved to `rust/rust.rtf` with source PDFs.
- [x] **7. Create Supabase migration** — done 2026-05-18. `supabase/migrations/20260519000000_init.sql` exists.
- [x] **8. Add startup docs** — done 2026-05-19. `weblayout/README.md` + `scoping-buddy/README.md` with start command + port.
- [x] **9. Initialize git repo** — done 2026-05-19. Initial commit 693ddfd. `.gitignore` in place.
- [ ] **10. Build Supabase tables** — ⚠️ BLOCKING. Run: `npx supabase login` → `npx supabase link --project-ref sjpocroqycxdcwunuxch` → `npx supabase db push`. Unblocks items 11, 12, Hermes, and all lesson work.
- [x] **11. Update intake form** — done 2026-05-19. Submit POSTs to Supabase REST API. Paste-to-Claude removed.
- [ ] **12. Retire Notion Sources DB** — blocked by item 10. Once tables exist + intake confirmed working → archive Notion Sources DB page (ID: 650738cadec547a1a905b631ce68d32d).

---

**Next session — start here (in order):**

| # | Task | Owner |
|---|---|---|
| 1 | Restart Claude Code — Mintlify MCP connects automatically | **You** ← do this now |
| 2 | Restart `node weblayout/server.mjs` to pick up new endpoints | **You** |
| 3 | Open `http://127.0.0.1:4322/youtube-links.html` → add YouTube URLs for lessons | **You** |
| 4 | Fix Mintlify site `/mcp` routing issue | Claude (needs MCP) |
| 5 | Build `WORKFLOW.md` — session workflow + scoping buddy flow | Claude |
| 6 | Update `roles.html` + `architecture.html` to new architecture | Claude |
| 7 | Add user journey + pipeline as Mintlify pages | Claude |
| 8 | `npx supabase db push` | **You** |
| 9 | Use cleaned Rust School Lesson 1–4 transcripts to refresh any placeholder-heavy lesson pages | Claude |

**Hard rule — pipeline gate:**
No content without transcript. No lesson without approved previous lesson.
Pipeline = INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED.

**Session 1 Notion pages:**
- Parent: https://www.notion.so/3654d68c3567814dab38fc31743b3760
- Source: https://www.notion.so/3654d68c356781ea99cbf889f1b9636f
- Class: https://www.notion.so/3654d68c356781f89215f601b8d68aa8
- Learning Notes: https://www.notion.so/3654d68c356781f59970f0153c5720a9

**Parked (don't touch yet):**
- `supabase db push` + Notion Sources DB retirement — deferred, not blocking lesson work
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
Columns match Supabase `sources` table schema exactly.
Once Supabase tables are built, this CSV feeds directly into the DB.
