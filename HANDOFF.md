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

**Key rule:** Lessons 1–16 are **theme buckets**, not a sequence. Drop content into whichever theme it fits. Study in any order.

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
│   └── Session Recaps
├── 🦀 Learning Rust for Solana
│   ├── Phase 1 — Rust Fundamentals
│   │   └── Lesson 1 — Setup + Variables  (shell, content pending)
│   ├── Production Board         Kanban — 16 theme slots
│   ├── YouTube Link Portal      All 16 video links
│   └── Rust + Solana — Sources  Source DB
└── 🤖 AI Tooling
    ├── ✍️ Articles
    ├── 🎬 Scripts & Output
    └── AI Tooling — Sources     Source DB
```

---

## Local Tools

| Tool | Path | Access |
|---|---|---|
| Intake Form | `weblayout/public/index.html` | `http://127.0.0.1:4322/index.html` |
| Architecture Diagram | `weblayout/public/architecture.html` | `http://127.0.0.1:4322/architecture.html` |
| Architecture Data | `weblayout/public/architecture.json` | Edit to update the diagram |
| Server | `weblayout/server.mjs` | `node weblayout/server.mjs` |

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
Still active until intake form is updated to POST to Supabase.

---

## Current State (2026-05-19 — Session 4)

**Done this session:**
- `kanban-local.md` created — local Kanban mirror, no Notion fetch needed mid-session
- `COURSE.md` + `OUTLINE.md` merged — OUTLINE.md archived, COURSE.md is now canonical with code examples
- `CONTEXT.md` merged into HANDOFF.md — CONTEXT.md archived, HANDOFF.md is the single source of truth
- YouTube URL table removed from HANDOFF.md — `youtube-sources.csv` is the local reference
- Git repo initialized at project root — `.gitignore` added
- Intake form updated → now POSTs directly to Supabase `sources` table (no more paste-to-Claude)
- HANDOFF.md "Unblocked Now" table added inline (no more separate CONTEXT.md)
- `supabase db push` blocked by interactive login — user to run 3 commands in terminal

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
> Carry this forward until all items are checked. Do not start lesson work until at least items 1–3 are done.

- [ ] **1. Merge COURSE.md + OUTLINE.md** — both describe the same 16 lessons with slightly different wording. Merge into one file. Archive the duplicate. Highest drift risk in the repo.
- [ ] **2. Merge CONTEXT.md into HANDOFF.md** — both have a Current State section. CONTEXT.md is redundant. Fold its Unblocked Now table in here, then archive it.
- [ ] **3. Consolidate YouTube source tracking** — remove URL table from this doc. URLs live in Supabase `sources` table once built. Until then, `youtube-sources.csv` is the local reference.
- [x] **4. Kill duplicate workflow-status** — done. `scoping-buddy/workflow-status.md` archived.
- [x] **5. Archive root architecture.html** — done. Weblayout version is canonical.
- [ ] **6. Rename rust.rtf** — keep at root for now, add one-line provenance note at top identifying the video series. Move to `database/` only after schema.sql is written.
- [x] **7. Create Supabase migration** — done. `supabase/migrations/20260519000000_init.sql` written. Run `supabase db push` from buddy tech folder to create tables on remote DB.
- [ ] **8. Add startup docs to tools/** — one-line README in `weblayout/` and `scoping-buddy/` with the start command and port number.
- [ ] **9. Initialize git repo** — `git init` at project root, add `.gitignore` (exclude `.DS_Store`, `weblayou/`, `_archive/`, `*.icloud`, `node_modules/`).
- [ ] **10. Build Supabase tables** — create `sources` and `content` tables per schema above.
- [ ] **11. Update intake form** — change Submit from generating a paste payload → POST directly to Supabase `sources` table.
- [ ] **12. Retire Notion Sources DB** — once intake form POSTs to Supabase and Hermes reads from Supabase, archive the Notion Sources DB page.

---

**Next session — start here:**
1. ⚡ `supabase db push` — run `npx supabase login`, `npx supabase link --project-ref sjpocroqycxdcwunuxch`, `npx supabase db push`. Verify tables appear in Supabase dashboard.
2. Checklist item 8 — startup docs (one-liner READMEs in weblayout/ and scoping-buddy/)
3. Checklist item 11 — update intake form to POST to Supabase (if tables confirmed built)
4. Then: User drops URLs → Hermes processes → lesson work begins

**Unblocked right now:**

| Task | Owner | Est. Time |
|---|---|---|
| Pull Lesson 1 transcript (video: BpPEoZW5IiY) | Claude | 5 min |
| Write Lesson 1 content | Claude | 30 min |
| Push Lesson 1 to Notion | Claude via MCP | 10 min |
| Add missing YouTube URLs — Lessons 3, 5, 6 | You | 5 min |
| Use Link Intake page to queue source links | You | ongoing |
| Run `supabase db push` (needs browser login) | You | 5 min |

**Parked (don't touch yet):**
- Lesson content generation for Lesson 1–16 buckets — waiting on transcripts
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

## YouTube Sources (Phase 1)

Local reference: `youtube-sources.csv` — do not duplicate here.
Lessons 1, 2, 4, 7, 8 have URLs. Lessons 3, 5, 6 URLs still missing.
Once Supabase tables are built, URLs move to `sources` table.
