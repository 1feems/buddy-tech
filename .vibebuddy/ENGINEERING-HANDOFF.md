# Repo Audit, Architecture Decisions & Data Layer Design

## Summary
Full repo audit completed and acted on. Full system architecture finalized — Supabase as data layer, Git for code and instructions, Notion for study content and Kanbans. Supabase schema designed (two tables). Decisions made on where transcripts, scripts, and summaries live. Intake form workflow redesigned. Remaining implementation items logged in HANDOFF.md checklist.

---

## Completed
- Full repo audit — duplicates, dead code, naming issues, drift risks documented
- `_archive/` folder created at root
- Root `architecture.html` archived — `weblayout/public/architecture.html` is the only copy
- Duplicate `scoping-buddy/workflow-status.md` archived — root `workflow-status.md` is the only copy
- HANDOFF.md updated — session 3 state, full checklist, Supabase schema, revised core loop
- `.vibebuddy/HANDOFF-TEMPLATE.md` created — engineering handoff template for future sessions
- `.vibebuddy/AGENT-INSTRUCTIONS.md` updated — read order now includes engineering handoff
- Step 7 (root restructure) explicitly skipped — not worth the effort at this stage
- **Architecture finalized:**
  - Supabase = data layer (sources + transcripts + generated content)
  - Git = code, agent instructions, templates, schema docs
  - Notion = lesson pages, Kanbans, session recaps
- **Supabase schema designed:**
  - `sources` table — URL metadata + raw transcript (Hermes writes transcript back here)
  - `content` table — scripts, summaries, lesson notes (multiple per source, linked by source_id)
- **Intake form redesigned:** Submit will POST directly to Supabase — no more paste-to-Claude step
- **Retired:** CSV files (replaced by Supabase), Notion Sources DB (replaced by Supabase)

---

## In Progress
- Nothing actively in progress. Next session picks up from checklist.

---

## Blockers
- `rust/Building bitcoin in Rust.pdf` is an iCloud placeholder — not downloaded. Will fail if any agent tries to read it. Must be downloaded before Phase 1 lesson writing begins.
- Lessons 3, 5, 6 YouTube URLs still MISSING — transcript pull blocked until URLs are found.
- Tables not yet created on remote DB — run `supabase db push` from buddy tech folder to push migration.

---

## Next Steps
Priority order from HANDOFF.md checklist:

1. ⚡ **`supabase db push`** — run from buddy tech folder. Creates `sources` + `content` tables. Verify in Supabase dashboard. Do this first.
2. **Merge COURSE.md + OUTLINE.md** — highest drift risk, unblocks clean lesson generation
3. **Merge CONTEXT.md into HANDOFF.md** — removes duplicate Current State
4. **Consolidate YouTube URL tracking** — remove table from HANDOFF.md
5. **Init git repo** — `git init`, `.gitignore` (exclude `.DS_Store`, `weblayou/`, `_archive/`, `*.icloud`, `node_modules/`)
6. **Update intake form** — POST to Supabase instead of generating paste payload
7. **Retire Notion Sources DB** — once Supabase intake is live

---

## Important Files
- `HANDOFF.md` — session state, Supabase schema, full checklist (read first every session)
- `workflow-status.md` — phase checklist (single copy, root only)
- `step-completion-log.md` — completion gate
- `weblayout/public/architecture.html` — canonical architecture diagram
- `weblayout/public/architecture.json` — edit to update diagram, not the HTML
- `_archive/` — nothing active reads from here
- `COURSE.md` + `OUTLINE.md` — STILL DUPLICATED, merge is item 1 next session

---

## Notes
- Supabase is now the data layer. "Notion is the source of truth" in old docs means Notion for content you study, not for operational data.
- Transcripts live in `sources.transcript` column — not as files on disk.
- Generated scripts/summaries live in `content` table rows — not as files on disk.
- `database/` folder in Git = `schema.sql` only. Not a folder of files.
- Two Supabase tables are enough for now. Don't add more until these are stable.

---

## Known Issues
- `COURSE.md` and `OUTLINE.md` both describe all 16 lessons — active drift risk until merged
- `CONTEXT.md` still exists and duplicates HANDOFF.md Current State — will lag
- `rust.rtf` name gives no indication of which video series it covers
- `weblayou/` (typo folder) still at root with 2 orphaned screenshots

---

## Setup / Run Instructions
- **Intake form:** `node weblayout/server.mjs` → http://127.0.0.1:4322/index.html
- **Architecture diagram:** http://127.0.0.1:4322/architecture.html (same server)
- **Scoping Buddy:** `node scoping-buddy/server.mjs` → http://127.0.0.1:4321
- **Supabase project URL:** `https://sjpocroqycxdcwunuxch.supabase.co`
- **Supabase anon key:** `sb_publishable_wQiZcW0nuUFXNqdXKokVdA_FDmCiW0W`
- **Push schema to DB:** `cd` into buddy tech folder → `supabase db push`
