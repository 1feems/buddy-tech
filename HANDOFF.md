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

All three pages served by the same server: `node weblayout/server.mjs` (port 4322).

| Tool | Path | URL |
|---|---|---|
| Intake Form | `weblayout/public/index.html` | `http://127.0.0.1:4322/index.html` |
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

## Current State (2026-05-19 — Session 4)

**Done this session:**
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
- [ ] **6. Rename rust.rtf** — still at root. Add one-line provenance note at top (which video series). Low priority.
- [x] **7. Create Supabase migration** — done 2026-05-18. `supabase/migrations/20260519000000_init.sql` exists.
- [ ] **8. Add startup docs** — one-line README in `weblayout/` and `scoping-buddy/` with start command + port. Quick win next session.
- [x] **9. Initialize git repo** — done 2026-05-19. Initial commit 693ddfd. `.gitignore` in place.
- [ ] **10. Build Supabase tables** — ⚠️ BLOCKING. Run: `npx supabase login` → `npx supabase link --project-ref sjpocroqycxdcwunuxch` → `npx supabase db push`. Unblocks items 11, 12, Hermes, and all lesson work.
- [x] **11. Update intake form** — done 2026-05-19. Submit POSTs to Supabase REST API. Paste-to-Claude removed.
- [ ] **12. Retire Notion Sources DB** — blocked by item 10. Once tables exist + intake confirmed working → archive Notion Sources DB page (ID: 650738cadec547a1a905b631ce68d32d).

---

**Next session — start here (in order):**

| # | Task | Owner | Blocks |
|---|---|---|---|
| 1 | ⚡ `npx supabase login` → `link --project-ref sjpocroqycxdcwunuxch` → `db push` | **You** (needs browser) | Everything below |
| 2 | Verify tables in Supabase dashboard (`sources` + `content` visible) | You + Claude | Confirms item 1 worked |
| 3 | Test intake form — drop 1 URL, hit Submit, confirm row appears in Supabase | You + Claude | Confirms end-to-end intake |
| 4 | Checklist item 8 — one-liner README in `weblayout/` and `scoping-buddy/` | Claude | Quick win, 5 min |
| 5 | Add missing YouTube URLs for Lessons 3, 5, 6 to `youtube-sources.csv` | **You** | Enables Hermes to pull those transcripts |
| 6 | Pull Lesson 1 transcript (video: `BpPEoZW5IiY`) | Claude | Lesson 1 content |
| 7 | Write Lesson 1 content → push to Notion | Claude | First lesson live |
| 8 | Retire Notion Sources DB (checklist item 12) | Claude | Clean workspace |

**What's blocked and why:**

| Item | Blocked by | Who unblocks |
|---|---|---|
| Hermes pipeline | Supabase tables don't exist | You — run `supabase db push` |
| Intake form live | Supabase tables don't exist | You — run `supabase db push` |
| All lesson content | Hermes hasn't pulled transcripts | Supabase tables first |
| Notion Sources DB retirement | Supabase intake not confirmed | Items 1–3 above |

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

## YouTube Sources (Phase 1)

Local reference: `youtube-sources.csv` — do not duplicate here.
Lessons 1, 2, 4, 7, 8 have URLs. Lessons 3, 5, 6 URLs still missing.
Once Supabase tables are built, URLs move to `sources` table.
