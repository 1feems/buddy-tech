# Engineering Handoff — Buddy Tech

## Summary
Two parallel courses running: Rust School (Sessions 1–4, class recordings) and Learning Rust for Solana (17-lesson YouTube course). Intake form upgraded with YouTube auto-fill and Review/Submit flow. Notion structure cleaned — templates moved to course level, stale pages archived, lesson order corrected to 17 lessons. YouTube sources for lessons 1–2 pending from user next session.

---

## Completed

### Session 6 (2026-05-19)
- Two-course structure clarified — Rust School (Sessions 1–4) vs Learning Rust for Solana (17 lessons). Separate Notion sections.
- Rust School landing page rebuilt — welcome text + sessions table.
- Sessions 2, 3, 4 Notion pages created — Source + Class + Learning Notes sub-pages per session. Recording links pre-filled.
- Templates relocated — 📝 Source Template + 📚 Class Template moved to Learning Rust for Solana level. No longer Rust School-specific.
- Lesson order corrected — 17 lessons. Ownership → Lesson 4, Traits added as Lesson 7. Notion + COURSE.md updated.
- 3 stale Notion task pages archived to 🗄️ _archive.
- `weblayout/server.mjs` — added `GET /api/sources` (reads sources.csv) and `GET /api/youtube-meta` (proxies YouTube oEmbed + page scrape for title/description).
- `weblayout/public/app.js` — YouTube URL paste auto-fills title, type, what-is-it. Review/Submit two-step flow. Lessons updated to 17.
- `weblayout/public/index.html` — Review button + review panel + saved sources table section below form.
- `weblayout/public/sources.html` — standalone sources preview page (also served at /sources.html).

### Session 5 (2026-05-19)
- `sources.csv` — clean slate, 2 rows, matches Supabase schema. `youtube-sources.csv` archived.
- GitHub repo live — private: https://github.com/1feems/buddy-tech. Remote `origin/main`.
- Items 10 + 12 deferred — `supabase db push` and Notion Sources DB retirement parked.
- Full repo cleanup — `weblayou/` archived, stray files archived, `rust.rtf` moved to `rust/`.
- `pipeline/` created — `transcripts/` + `synthesis/` + `SYNTHESIS-TEMPLATE.md`. Tool-agnostic assets.
- `templates/` created — `LESSON-SUMMARY-TEMPLATE.md` (Source pages) + `LESSON-PLAN-TEMPLATE.md` (Class pages) + others moved from root.
- AI Development Governance added to `CLAUDE.md` + this doc.
- Intake form fixed — POSTs to local `/api/sources` endpoint → writes `sources.csv`. No Supabase needed until db push is run.
- `rust school lessons.rtf` converted → `pipeline/transcripts/Rust School/rust-school-outline.txt`. Original in `rust/`.
- Session 1 Notion pages built — parent + Source + Class + Learning Notes under 🏫 Rust School.
- Session 1 transcript saved — `pipeline/transcripts/Rust School/session-1-transcript.txt`.
- Source + Class pages use correct templates — LESSON-SUMMARY-TEMPLATE for Source, LESSON-PLAN-TEMPLATE for Class.
- **Pipeline rule established** — no content without transcript. INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED. Saved to memory.
- Sessions 2–4 transcripts pending from user — will build pages as each transcript arrives.

### Session 4 (2026-05-19)
- `kanban-local.md` — local Kanban mirror. Fetch from Notion at session start, push updates at end.
- `COURSE.md` + `OUTLINE.md` merged — OUTLINE.md archived. COURSE.md is canonical.
- `CONTEXT.md` merged into HANDOFF.md — archived. HANDOFF.md is single source of truth.
- YouTube URL table removed from HANDOFF.md — points to `sources.csv` (was `youtube-sources.csv`).
- Git repo initialized — `.gitignore` added, initial commit 693ddfd.
- Intake form updated — POSTs directly to Supabase `sources` table via REST API. No paste-to-Claude step.
- `roles.html` built — PM view: status bar, data flow diagram, role cards, tools list. Served at port 4322.
- Session 4 recap pushed to Notion Session Recaps page.

### Session 3 (2026-05-18)
- Full repo audit — duplicates, dead code, naming issues, drift risks documented.
- `_archive/` folder created at root.
- Root `architecture.html` archived — `weblayout/public/architecture.html` is canonical.
- Duplicate `scoping-buddy/workflow-status.md` archived — root copy is canonical.
- Architecture finalized: Supabase = data layer, Git = code/instructions, Notion = study content + Kanbans.
- Supabase schema designed — `sources` table (URLs + transcripts) + `content` table (generated scripts/summaries).
- Migration file written: `supabase/migrations/20260519000000_init.sql`.
- `.vibebuddy/HANDOFF-TEMPLATE.md` created.

---

## In Progress
- YouTube sources for Lessons 1 + 2 — user submitting next session via intake form.

---

## Blockers
- **Rust School Sessions 2–4 transcripts missing** — Google Drive recordings, large files, can't download. User needs alternative (Notta or similar). Session 1 transcript done.
- **Session 1 not yet approved** — user needs to read Class page, do install exercise, fill Learning Notes.
- **Supabase tables not created** — `supabase db push` deferred. Does NOT block lesson work.

---

## Lesson Pipeline State

### Rust School
| Session | Transcript | Notion Pages | Status |
|---|---|---|---|
| Session 1 — Intro to Rust | ✅ `session-1-transcript.txt` | ✅ Source + Class + Learning Notes | Awaiting user approval |
| Session 2 — Rust Basics | ⬜ Pending | ✅ Shell pages built | Blocked on transcript |
| Session 3 — Ownership, Borrowing & Lifetimes | ⬜ Pending | ✅ Shell pages built | Blocked on transcript |
| Session 4 — Collections & Types | ⬜ Pending | ✅ Shell pages built | Blocked on transcript |

### Learning Rust for Solana
| Lesson | YouTube Source | Notion Page | Status |
|---|---|---|---|
| Lesson 1 — Setup + Variables | ⬜ Pending from user | ⬜ Shell exists | Pending source |
| Lesson 2 — Data Types + Strings | ⬜ Pending from user | ⬜ Not built | Pending source |
| Lessons 3–17 | ⬜ Pending | ⬜ Not built | Pending |

---

## Next Steps (priority order)

1. **Submit YouTube links Lessons 1 + 2** — user uses intake form at `http://127.0.0.1:4322`. Start server first.
2. **Map sources to lessons** — Claude maps submitted URLs, flags Rust School overlap after sources are in.
3. **Rust School transcripts** — Sessions 2–4. User needs Notta or similar to transcribe Google Drive videos without downloading.
4. **User approves Session 1** — read Class page, do install exercise (`rustup`, `cargo new`, `cargo run`), fill Learning Notes.
5. **`supabase db push`** — whenever user is ready. Deferred, non-blocking.

---

## Important Files

| File | Purpose |
|---|---|
| `HANDOFF.md` | Session state, Supabase schema, full checklist — read first every session |
| `kanban-local.md` | Local Kanban mirror — fetch from Notion at start, push at end |
| `sources.csv` | Local source tracking — 2 rows, matches Supabase schema |
| `COURSE.md` | Canonical 16-lesson curriculum |
| `pipeline/transcripts/` | Raw transcripts from yt-dlp — Hermes writes here |
| `pipeline/synthesis/` | Synthesis docs — Hermes writes, Claude reads |
| `pipeline/SYNTHESIS-TEMPLATE.md` | Template for synthesis output — tool-agnostic, reader-first |
| `templates/LESSON-TEMPLATE.md` | Full lesson structure — Claude uses to write Notion pages |
| `templates/LEARNING-GUIDE-TEMPLATE.md` | Learner's self-assessment guide |
| `templates/PROMPT.md` | Claude lesson generation prompt |
| `rust/` | Source PDFs and notes — `rust.rtf`, Building Bitcoin in Rust PDF |
| `workflow-status.md` | Phase checklist |
| `step-completion-log.md` | Completion gate — verify before marking Kanban Done |
| `weblayout/public/architecture.html` | Canonical architecture diagram |
| `weblayout/public/architecture.json` | Edit this to update diagram, not the HTML |
| `weblayout/public/index.html` | Intake form — POSTs to Supabase |
| `weblayout/public/roles.html` | PM view — roles, flow, status |
| `supabase/migrations/20260519000000_init.sql` | DB schema — push this to create tables |
| `_archive/` | Dead files — nothing active reads from here |

---

## Setup / Run Instructions

```bash
# Main tools (intake form, architecture, PM view) — port 4322
node weblayout/server.mjs

# Scoping Buddy — port 4321
node scoping-buddy/server.mjs
```

| Tool | URL |
|---|---|
| Intake form | http://127.0.0.1:4322/index.html |
| Architecture diagram | http://127.0.0.1:4322/architecture.html |
| PM View | http://127.0.0.1:4322/roles.html |
| Scoping Buddy | http://127.0.0.1:4321 |

**Supabase:**
- Project URL: `https://sjpocroqycxdcwunuxch.supabase.co`
- Anon key: `sb_publishable_wQiZcW0nuUFXNqdXKokVdA_FDmCiW0W`
- Push schema: `cd` into buddy tech folder → `supabase db push`

**GitHub:**
- Repo: https://github.com/1feems/buddy-tech (private)
- Push: `git add -A && git commit -m "message" && git push`

---

## AI Development Governance

Rules enforced every session — defined in `CLAUDE.md`, repeated here for engineering context:

- No duplicate pages or files — check before creating
- No "final-final-v2" filenames — one canonical file, archive the old one to `_archive/`
- Components must be reusable — extract anything used more than once
- Every feature gets its own folder — no loose files at root except top-level docs
- Docs updated before implementation — HANDOFF.md first, then build
- Archive unused experiments each session — move to `_archive/`
- All UI follows DESIGN_SYSTEM.md — flag if that file doesn't exist before building UI

> `DESIGN_SYSTEM.md` does not yet exist. Do not invent a style — flag it when UI work begins.

---

## Architecture Notes
- Supabase is the data layer. "Notion is the source of truth" in old docs = Notion for content you study, not operational data.
- Transcripts live in `sources.transcript` column — not as files on disk.
- Generated scripts/summaries live in `content` table rows — linked to `sources` by `source_id`.
- `sources.csv` is the local working copy until Supabase tables are built. Same columns, same values.
- Two Supabase tables are enough for now. Don't add more until these are stable.
- `rust.rtf` at root = notes from a video series. Name is unclear — low priority rename.
