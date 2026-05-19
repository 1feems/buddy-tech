# Engineering Handoff — Buddy Tech

## Summary

Architecture redesign approved and planned (Session 7, 2026-05-19). Moving from Notion-based lessons to GitHub repo + Mintlify study site. Pipeline is now course-agnostic and multi-output. `docs/` folder is the new study layer — Mintlify reads from it. Two courses running: Rust School (4 sessions) and Learning Rust for Solana (17 lessons). Build plan written — 9 phases with checkbox tasks.

---

## Completed

### Session 7 (2026-05-19)

- Architecture redesign spec written — `docs/superpowers/specs/2026-05-19-architecture-pipeline-redesign.md`
- Build plan written — `docs/superpowers/plans/2026-05-19-architecture-pipeline-build.md`
- `ARCHITECTURE.md` created at root — old Notion-based version, will be rewritten in Phase 8 of plan
- `pipeline/PIPELINE.md` written — 5 pipeline stages, two transcript paths, multi-output
- `pipeline/pull-transcript.mjs` committed (was untracked)
- `pipeline/transcripts/rust-school/` — renamed from `Rust School /` (trailing space removed)
- `weblayout/README.md` + `scoping-buddy/README.md` — startup docs added (checklist item 8 done)
- `docs/superpowers/` folder created for specs and plans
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
| 1 | Create docs/ + content/ + pipeline/transcripts/ folders | ⬜ |
| 2 | Update 2 existing templates (lesson-synthesis, lesson-landing) | ⬜ |
| 3 | Write 5 new templates (exercise, source-viewer, YT script, Instagram, article) | ⬜ |
| 4 | Populate Rust School docs (4 sessions × 3 pages from existing content) | ⬜ |
| 5 | Write landing pages (learn-rust, rust-school, rust-solana, ai, ai-tooling) | ⬜ |
| 6 | Build generate.mjs + fix intake form transcript_status for text sources | ⬜ |
| 7 | Mintlify setup — mint.json + test locally | ⬜ |
| 8 | Rewrite ARCHITECTURE.md | ⬜ |
| 9 | Update HANDOFF.md + ENGINEERING-HANDOFF.md | ⬜ (this file) |

---

## Templates Needed

| # | Template | File | Status |
|---|---|---|---|
| 1 | Session Landing | `templates/lesson-landing.mdx` | Partial — update LESSON-PLAN-TEMPLATE.md |
| 2 | Lesson Synthesis | `templates/lesson-synthesis.mdx` | Partial — update LESSON-TEMPLATE.md |
| 3 | Exercise Page | `templates/exercise.mdx` | Missing |
| 4 | Source Viewer | `templates/source-viewer.mdx` | Missing |
| 5 | YouTube Script | `templates/youtube-script.md` | Missing |
| 6 | Instagram | `templates/instagram.md` | Missing |
| 7 | Article | `templates/article.md` | Missing |

**Voice (all templates):** 10th grade reading level. Smart friend over coffee. No jargon without defining it. Concept → Analogy → Code → Why it matters for Solana.

---

## Lesson Pipeline State

### Rust School
| Session | Transcript | Docs pages | Status |
|---|---|---|---|
| Session 1 — Intro to Rust | ✅ `session-1-transcript.txt` | ⬜ To build in Phase 4 | Ready to build |
| Session 2 — Rust Basics | ⬜ Pending | ⬜ Stub only | Blocked on transcript |
| Session 3 — Ownership | ⬜ Pending | ⬜ Stub only | Blocked on transcript |
| Session 4 — Collections | ⬜ Pending | ⬜ Stub only | Blocked on transcript |

### Learning Rust for Solana
| Lesson | Source | Status |
|---|---|---|
| Lesson 1 | ⬜ YouTube link pending | Blocked on source |
| Lessons 2–17 | ⬜ Pending | Blocked on source |

---

## Blockers

- **Supabase tables not built** — run: `npx supabase login` → `npx supabase link --project-ref sjpocroqycxdcwunuxch` → `npx supabase db push`
- **Rust School Sessions 2–4 transcripts** — manual paste needed from Google Drive recordings
- **YouTube sources for Lessons 1–17** — user submits via intake form

---

## Important Files

| File | Purpose |
|---|---|
| `HANDOFF.md` | Session state + next steps — read first every session |
| `ARCHITECTURE.md` | Repo structure (needs rewrite — Phase 8 of plan) |
| `docs/superpowers/specs/2026-05-19-architecture-pipeline-redesign.md` | Approved design spec |
| `docs/superpowers/plans/2026-05-19-architecture-pipeline-build.md` | Build plan with checkbox tasks |
| `pipeline/pull-transcript.mjs` | YouTube → .txt transcript puller |
| `pipeline/generate.mjs` | transcript + template → output file (TO BUILD) |
| `pipeline/transcripts/rust-school/` | Rust School raw transcripts |
| `pipeline/synthesis/` | Synthesis docs |
| `templates/` | Content templates (7 needed, 2 exist and need updating) |
| `weblayout/server.mjs` | Local web server — intake form + sources preview |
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

# Generate content from transcript (Phase 6 — not built yet)
node pipeline/generate.mjs --input <transcript-file> --template <type> --course <course>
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
