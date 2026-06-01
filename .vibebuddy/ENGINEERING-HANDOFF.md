# Engineering Handoff — Buddy Tech

## Summary

Site is live at `https://buddyteach.netlify.app/` — deployed from GitHub via Netlify. Mintlify is the build framework (MDX → Next.js SPA via `npx mintlify export`). Netlify is the host. `netlify.toml` controls build command and SPA redirect rule.

**Current blocker:** Inner pages redirect to home instead of showing content. Root cause suspected: Mintlify's exported SPA may load JS assets from absolute Mintlify CDN paths rather than the Netlify domain. Investigation and fix is the top priority for the next session. Full scoped plan in HANDOFF.md.

Rust School (Sessions 1–5) is fully built: each session has index, lesson, synthesis, exercise, homework (2–5), learning-guide, and notes pages. Session 5 transcript and recording exist but lesson content has not yet been reviewed against the recording.

---

## Completed

### Session 21 (2026-06-01) — New templates, rust-journey repo, Rust School pipeline redesign

**Templates:**
- `templates/LESSON-RECAP-TEMPLATE.md` — new. Replaces synthesis + lesson.md for Rust School. Sections: Key Takeaways, Why This Matters, Important Rules, Key Terms, Key Concepts (with code), Step-by-Step Walkthrough, Common Confusions, Common Mistakes, Source
- `templates/RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` — new. Rust School only. Sections 1–9 (trimmed from general template which runs 0–12)
- `templates/HOMEWORK-TEMPLATE.md` — new. Step-by-step homework format: Assigned, Goal, Final Outcome, Concepts Practiced, Step-by-Step Breakdown (per step: What/Why/Starter Code/Expected Result), Common Mistakes, Debugging Hints, Stretch Goals, Completion Checklist
- `templates/STUDY-GUIDE-TEMPLATE.md` — trimmed. Removed sections 10 (Tiny Drills), 14 (Transcript Coverage Check), 15 (Final Study Checklist). Now runs sections 0–12

**New public repo — `1feems/rust-journey`:**
- Local path: `/Users/feems/Desktop/rust-journey`
- GitHub: `https://github.com/1feems/rust-journey`
- Separate from buddy-tech. Public learning portfolio for Rust School content
- Structure: `rust-school/lessons/session-N/` (overview, lesson-recap, study-guide) + `rust-school/homework/session-N/` + `vocabulary/` + `exercises/` + `learning-notes/`
- All 6 sessions populated (sessions 1–6)

**Pipeline redesign — Rust School:**
- Old: 6 pages (overview, synthesis, lesson, study-guide, homework, exercise) → buddy-tech
- New: 4 pages (overview, lesson-recap, study-guide, homework) → rust-journey
- `pipeline/PIPELINE.md` updated to reflect new page set, templates, and output repo
- `HANDOFF.md` updated — buddy-tech changes from this session NOT yet pushed to GitHub

**⚠️ Pending push to buddy-tech:**
The following files are updated locally but not yet committed/pushed:
`templates/LESSON-RECAP-TEMPLATE.md`, `templates/RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md`, `templates/HOMEWORK-TEMPLATE.md`, `templates/STUDY-GUIDE-TEMPLATE.md`, `pipeline/PIPELINE.md`, `HANDOFF.md`, `.vibebuddy/ENGINEERING-HANDOFF.md`

---

### Session 13 (2026-05-22) — Synthesis pages for all 5 sessions

- `synthesis.mdx` created for Sessions 1–5. Each file has: **Overview** (bullets, quick scan), **Summary** (3–4 paragraph narrative of the recording), Q&A from students, Key concepts, Moments worth remembering, Connections
- `SYNTHESIS-TEMPLATE.txt` and `SYNTHESIS-TEMPLATE.md` updated — Overview and Summary are now two distinct sections
- `templates/synthesis.mdx` created — site-facing MDX template
- `mint.json` updated — synthesis in nav for all 5 sessions (order: index → lesson → synthesis → exercise → homework → learning-guide → notes)
- Pushed to GitHub — commits `eab46b8`, `2909e86`
- **⚠️ Open issue:** Inner pages at `https://buddyteach.netlify.app/docs/*` redirect to home. Full diagnosis and fix plan in HANDOFF.md Session 13 block.

### Session 12 (2026-05-22) — Session 5 pages + exercise pages + Netlify deployment fix

- Session 5 (`lesson.mdx`, `homework.mdx`, `learning-guide.mdx`, `index.mdx`) created — Structs, impl Blocks & State Design
- `notes.mdx` added to all 5 sessions
- Rust School Recap section added to all 5 `learning-guide.mdx` pages
- Rust School landing page rebuilt
- `exercise.mdx` created for all 5 sessions — built from lesson content, not placeholder
- Green colour scheme applied (`#16A34A`), logo + favicon added
- **Netlify hosting established** — site at `https://buddyteach.netlify.app/`, auto-deploys from GitHub `1feems/buddy-tech` on push to main
- **`netlify.toml` committed** — overrides dashboard build command, adds SPA redirect rule:
  - Build command: `npx mintlify export && unzip -o export.zip`
  - Publish dir: `dist`
  - Redirects: `/* → /index.html 200`
- Root cause of old build failure documented: `unzip -d dist` created `dist/dist/` (ZIP already has top-level `dist/`). Fixed by removing `-d dist` and adding `-o` flag.
- Pushed to GitHub — commits include `d47aae2`, `48fe477`, `fc53b65`

### Session 11 (2026-05-20) — Full Rust School page rebuild + new page types

- All 4 `lesson.mdx` pages rebuilt using updated template (sourced from cleaned transcripts). New structure: Overview, Why This Matters, Core Concept, Mental Model, Key Concepts, Syntax Breakdown, Common Mistakes, Solana Relevance, Vocabulary, Connection to Future Lessons.
- `homework.mdx` created for sessions 2, 3, 4 — step-by-step with starter code, debugging hints, Solana connection, code paste spot for Claude review.
- `learning-guide.mdx` created for all 4 sessions — student fill-in with contextual hints + Lesson Feedback section for flagging AI content issues post-recording.
- `mint.json` updated — 4 pages per session (landing, lesson, homework, learning-guide). Exercise pages removed and archived.
- Old `exercise.mdx` files archived to `_archive/session-pages/`. `lesson-synthesis.mdx` template archived.
- Sessions Inventory Overview text now in all session `index.mdx` landing pages.
- Pushed to GitHub — commit `ae1e8df`. Mintlify site live and auto-deploying from main.
- **Next:** Learner reviews Rust School on Mintlify live site (https://me-1a3586ed.mintlify.app), flags any issues via Lesson Feedback section in learning-guide.mdx.

### Session 10 (2026-05-20) — Rust School transcript cleanup + inventory

- Rust School raw transcript/source files preserved in `pipeline/transcripts/rust-school/Archive/`.
- Cleaned course-only transcript files created:
  - `pipeline/transcripts/rust-school/cleaned/lesson-1-introduction-to-rust.txt`
  - `pipeline/transcripts/rust-school/cleaned/lesson-2-rust-basics.txt`
  - `pipeline/transcripts/rust-school/cleaned/lesson-3-ownership-borrowing-lifetimes.txt`
  - `pipeline/transcripts/rust-school/cleaned/lesson-4-rust-collections-errors.txt`
- `pipeline/transcripts/rust-school/Sessions Inventory.txt` rebuilt in clean lesson-page format:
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
- Plain-text viewing folder created at `templates/tempaltestxt/`.
- `.txt` copies of templates added to `templates/tempaltestxt/`, including `Sessions-Inventory.txt`.
- Naming convention note: Rust School is still historically "Sessions 1–4" in older docs/Notion, but local cleaned transcript/inventory work now labels them as **Lesson 1–4**.

### Session 8 (2026-05-19) — All 9 build plan phases done

- **Phase 1** — `docs/`, `content/`, `pipeline/transcripts/` folders + `.gitkeep` files
- **Phase 2** — `templates/lesson-synthesis.mdx` + `templates/lesson-landing.mdx` updated to MDX
- **Phase 3** — 5 new templates: `exercise.mdx`, `source-viewer.mdx`, `youtube-script.md`, `instagram.md`, `article.md`
- **Phase 4** — Rust School sessions 1–4: `index.mdx` + `exercise.mdx` per session. Session 1 also has `lesson.mdx`.
- **Phase 5** — Landing pages: `docs/learn-rust/index.mdx`, `docs/learn-rust/rust-school/index.mdx`, `docs/learn-rust/rust-solana/index.mdx`, `docs/ai/index.mdx`, `docs/ai/ai-tooling/index.mdx`
- **Phase 6** — `pipeline/generate.mjs` built. Intake form `transcript_status` fixed for text sources (N/A not "Not Pulled").
- **Phase 7** — `mint.json` written with full nav config.
- **Phase 8** — `ARCHITECTURE.md` fully rewritten for new architecture.
- **Phase 9** — HANDOFF.md + this file updated.

### Session 7 (2026-05-19)

- Architecture redesign spec written — `docs/superpowers/specs/2026-05-19-architecture-pipeline-redesign.md`
- Build plan written — `docs/superpowers/plans/2026-05-19-architecture-pipeline-build.md`
- `pipeline/PIPELINE.md` written — 5 pipeline stages, two transcript paths, multi-output
- `pipeline/pull-transcript.mjs` committed (was untracked)
- `pipeline/transcripts/rust-school/` — renamed from `Rust School /` (trailing space removed)
- `weblayout/README.md` + `scoping-buddy/README.md` — startup docs added
- Scoping-buddy description corrected — reads HANDOFF.md + ENGINEERING-HANDOFF.md, not Notion Kanban

### Session 6 (2026-05-19)
- Two-course structure clarified — Rust School (Sessions 1–4) vs Learning Rust for Solana (17 lessons).
- Rust School landing page rebuilt. Sessions 2, 3, 4 Notion pages created with recording links.
- Templates relocated — Source Template + Class Template moved to Learning Rust for Solana level.
- Lesson order corrected — 17 lessons. Ownership → Lesson 4, Traits added as Lesson 7.
- `weblayout/server.mjs` — added `GET /api/sources` and `GET /api/youtube-meta` endpoints.
- `weblayout/public/app.js` — YouTube auto-fill, Review/Submit two-step flow.
- `weblayout/public/sources.html` — standalone sources preview page.

### Session 5 (2026-05-19)
- `sources.csv` — clean slate, matches Supabase schema. `youtube-sources.csv` archived.
- GitHub repo live — private: https://github.com/1feems/buddy-tech.
- `pipeline/` created — `transcripts/` + `synthesis/` + `SYNTHESIS-TEMPLATE.md`.
- `templates/` created — `LESSON-SUMMARY-TEMPLATE.md`, `LESSON-PLAN-TEMPLATE.md`, others.
- AI Development Governance added to `CLAUDE.md` + this doc.
- Intake form fixed — POSTs to `/api/sources` → writes `sources.csv`.
- Session 1 transcript saved — `pipeline/transcripts/rust-school/session-1-transcript.txt`.
- **Pipeline rule established** — no content without transcript.

---

## Architecture (target — as of Session 7)

```
buddy-tech/
├── docs/                    ← Mintlify reads this (study site)
│   ├── mint.json
│   ├── learn-rust/
│   │   ├── rust-school/     ← Sessions 1–4 (3 pages each)
│   │   └── rust-solana/     ← Lessons 1–17 (3 pages each)
│   ├── ai/
│   │   └── ai-tooling/
│   └── sources/             ← Source + transcript viewer
├── pipeline/
│   ├── pull-transcript.mjs  ← YouTube → .txt via yt-dlp
│   ├── generate.mjs         ← transcript + template → output (TO BUILD)
│   ├── transcripts/
│   │   ├── rust-school/
│   │   ├── rust-solana/
│   │   └── ai-tooling/
│   └── synthesis/
├── content/                 ← Non-lesson generated output
│   ├── scripts/youtube/
│   ├── scripts/instagram/
│   └── articles/
├── templates/               ← 7 templates total (2 updated, 5 new)
├── weblayout/               ← Intake form (port 4322)
├── scoping-buddy/           ← Pomodoro scoper (port 4321)
├── supabase/                ← DB schema
└── _archive/
```

## Pipeline

```
[Video: YouTube]  → pull-transcript.mjs → pipeline/transcripts/<course>/
[Video: GDrive]   → manual paste        → pipeline/transcripts/<course>/
[Text: X/Article/PDF] → skip transcript  ↘
                                           ↓
                                     Synthesis
                                           ↓
                              generate.mjs + template
                                           ↓
                    ├── lesson      → docs/<course>/
                    ├── YT script   → content/scripts/youtube/
                    ├── Instagram   → content/scripts/instagram/
                    └── article     → content/articles/
```

## Three User Journeys

| Journey | Tool |
|---|---|
| Content Curator — drop links | Intake form (port 4322) |
| Learner — study lessons | Mintlify site (reads docs/) |
| Agent Creator — generate scripts/articles | generate.mjs + templates |

---

## Build Plan — 9 Phases

Full plan: `docs/superpowers/plans/2026-05-19-architecture-pipeline-build.md`

| Phase | Task | Status |
|---|---|---|
| 1 | Create docs/ + content/ + pipeline/transcripts/ folders | ✅ |
| 2 | Update 2 existing templates (lesson-synthesis, lesson-landing) | ✅ |
| 3 | Write 5 new templates (exercise, source-viewer, YT script, Instagram, article) | ✅ |
| 4 | Populate Rust School docs (4 sessions × 3 pages from existing content) | ✅ |
| 5 | Write landing pages (learn-rust, rust-school, rust-solana, ai, ai-tooling) | ✅ |
| 6 | Build generate.mjs + fix intake form transcript_status for text sources | ✅ |
| 7 | Mintlify setup — mint.json + test locally | ✅ mint.json done. CLI install pending (user action). |
| 8 | Rewrite ARCHITECTURE.md | ✅ |
| 9 | Update HANDOFF.md + ENGINEERING-HANDOFF.md | ✅ |

---

## Templates

**Rust School (output → rust-journey):**

| Template | File | Pages it produces |
|---|---|---|
| Overview | `templates/OVERVIEW-TEMPLATE.md` | `01-overview.md` |
| Lesson Recap | `templates/LESSON-RECAP-TEMPLATE.md` | `02-lesson-recap.md` |
| Study Guide (Rust School) | `templates/RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` | `03-study-guide.md` |
| Homework | `templates/HOMEWORK-TEMPLATE.md` | `homework/session-N/homework.md` |

**rust-for-solana + AI subjects (output → buddy-tech):**

| Template | File | Pages it produces |
|---|---|---|
| Overview | `templates/OVERVIEW-TEMPLATE.md` | `01-overview.md` |
| Synthesis | `pipeline/SYNTHESIS-TEMPLATE.md` | `02-synthesis.md` |
| Lesson | `templates/PRACTITIONER-LESSON-TEMPLATE.md` | `03-lesson.md` |
| Study Guide (general) | `templates/STUDY-GUIDE-TEMPLATE.md` | `04-study-guide.md` |
| Exercise | `templates/EXERCISE-TEMPLATE.md` | `05-exercise.md` |

**Content track:**

| Template | File |
|---|---|
| YouTube Script | `templates/youtube-script.md` |
| Instagram | `templates/instagram.md` |
| Article | `templates/article.md` |

**Voice (all templates):** 10th grade reading level. Smart friend over coffee. No jargon without defining it. Concept → Analogy → Code → Why it matters for Solana.

---

## Lesson Pipeline State

### Rust School (output → rust-journey, new 4-page format)

| Session | Transcript | rust-journey pages | Status |
|---|---|---|---|
| Session 1 — Intro to Rust | ✅ cleaned | ✅ overview, lesson-recap, study-guide (no homework — session 1) | Complete |
| Session 2 — Rust Basics | ✅ cleaned | ✅ overview, lesson-recap, study-guide, homework | Complete |
| Session 3 — Ownership | ✅ cleaned | ✅ overview, lesson-recap, study-guide, homework | Complete |
| Session 4 — Collections | ✅ cleaned | ✅ overview, lesson-recap, study-guide, homework | Complete |
| Session 5 — Structs | ✅ cleaned | ✅ overview, lesson-recap, study-guide, homework | Complete |
| Session 6 — Error Handling | ⬜ not yet added | ✅ overview, lesson-recap, study-guide, homework | Built from existing buddy-tech content — transcript not yet in pipeline |
| Session 7+ | ⬜ pending | ⬜ pending | Waiting for transcript |

### Learning Rust for Solana
| Lesson | Source | Status |
|---|---|---|
| Lesson 1 | ⬜ YouTube link pending | Blocked on source |
| Lessons 2–17 | ⬜ Pending | Blocked on source |

---

## Blockers

| Blocker | Impact | Action |
|---|---|---|
| **Inner pages redirect to home** on `buddyteach.netlify.app` | Site unusable for study | See fix plan in HANDOFF.md Session 13 |
| **Supabase tables not built** | Hermes and intake form blocked | `npx supabase login` → `npx supabase link --project-ref sjpocroqycxdcwunuxch` → `npx supabase db push` |
| **Session 5 lesson not reviewed** | Lesson may have placeholder content | User watches recording → fills `notes.mdx` → Claude patches `lesson.mdx` |
| **YouTube sources for Lessons 1–17** | Rust for Solana course blocked | User submits via intake form |

---

## Important Files

| File | Purpose |
|---|---|
| `HANDOFF.md` | Session state + next steps — read first every session |
| `.vibebuddy/ENGINEERING-HANDOFF.md` | This file — technical state, architecture, blockers |
| `netlify.toml` | Netlify build command + SPA redirect rule — do not remove |
| `mint.json` | Mintlify nav config — all pages must be listed here to appear in the site |
| `ARCHITECTURE.md` | Repo structure reference |
| `pipeline/SYNTHESIS-TEMPLATE.txt` | Template for synthesis pages — Overview (bullets) + Summary (paragraphs) + Q&A + Key concepts + Moments + Connections |
| `pipeline/transcripts/rust-school/cleaned/` | Cleaned Rust School transcripts (Sessions 1–4) — source of truth for lesson content |
| `pipeline/transcripts/rust-school/Sessions Inventory.txt` | Clean session inventory |
| `templates/synthesis.mdx` | Site-facing MDX synthesis page template |
| `pipeline/pull-transcript.mjs` | YouTube → .txt transcript puller |
| `pipeline/generate.mjs` | transcript + template → output file |
| `weblayout/server.mjs` | Local web server — intake form + sources preview (port 4322) |
| `sources.csv` | Local source queue (interim until Supabase tables exist) |
| `supabase/migrations/20260519000000_init.sql` | DB schema |
| `_archive/` | Dead files — nothing active reads here |

---

## Setup / Run

```bash
# Intake form + sources preview (port 4322)
node weblayout/server.mjs

# Scoping Buddy — reads HANDOFF.md + ENGINEERING-HANDOFF.md (port 4321)
node scoping-buddy/server.mjs

# Pull a YouTube transcript
node pipeline/pull-transcript.mjs <youtube-url>
# Requires: brew install yt-dlp

# Generate content from transcript
node pipeline/generate.mjs --transcript <path> --template <lesson|youtube-script|instagram|article> --course <rust-school|rust-solana|ai-tooling> [--session <n>] [--title <title>]

# Mintlify preview (install first: npm install -g mintlify)
mintlify dev
```

**Supabase:**
- Project URL: `https://sjpocroqycxdcwunuxch.supabase.co`
- Anon key: `sb_publishable_wQiZcW0nuUFXNqdXKokVdA_FDmCiW0W`

**GitHub:** https://github.com/1feems/buddy-tech (private)

---

## AI Development Governance

- No duplicate pages or files — check before creating
- No "final-final-v2" filenames — one canonical file, archive old to `_archive/`
- Every feature gets its own folder — no loose files at root except top-level docs
- Docs updated before implementation — HANDOFF.md first, then build
- All UI follows DESIGN_SYSTEM.md — flag if it doesn't exist (`DESIGN_SYSTEM.md` does not yet exist)
