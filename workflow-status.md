# Workflow Status — Buddy Tech
_Last updated: 2026-05-20_

> Quick visual scan. For verified proof on each item, see `step-completion-log.md`.

Legend: ✅ Complete | 🔄 In Progress | ⬜ Not Started | 🚫 Blocked

---

## Phase 0 — Infrastructure Setup

| # | Task | Status |
|---|---|---|
| 0.1 | Notion workspace created | ✅ |
| 0.2 | Notion MCP connected (OAuth) | ✅ |
| 0.3 | Project Build Board (Kanban database) | ✅ |
| 0.4 | Kanban updated — 7 status columns + 6 new card fields | ✅ |
| 0.5 | Production Board (lesson tracking Kanban) | ✅ |
| 0.6 | Project Scope — Full PM View | ✅ |
| 0.7 | PRD — Product Requirements | ✅ |
| 0.8 | Design Doc — System Architecture | ✅ |
| 0.9 | Session Recaps page + Build Day 1 recap | ✅ |
| 0.10 | Architecture — Roles & Workflow page | ✅ |
| 0.11 | YouTube Link Portal | ✅ |
| 0.12 | YouTube Sources database | ✅ |
| 0.13 | Lesson 1 shell page | ✅ |
| 0.14 | youtube-sources.csv (local backup) | ✅ |
| 0.15 | AGENT-INSTRUCTIONS.md updated | ✅ |
| 0.16 | PROJECT.md updated | ✅ |
| 0.17 | Git repo initialized + GitHub push | ✅ https://github.com/1feems/buddy-tech |
| 0.18 | kanban-local.md (session Kanban mirror) | ✅ |
| 0.19 | COURSE.md + OUTLINE.md merged | ✅ |
| 0.20 | CONTEXT.md folded into HANDOFF.md | ✅ |
| 0.21 | Supabase schema written + migration file | ✅ supabase/migrations/20260519000000_init.sql |
| 0.22 | Intake form → POST to Supabase REST API | ✅ |
| 0.23 | Supabase tables built (supabase db push) | 🚫 Blocked — user action needed |

**Phase 0: 22/23 complete. Item 0.23 blocked on user running `npx supabase db push`.**

---

## Architecture Redesign — Sessions 7 + 8 (complete)

Replacing Notion lesson pages with GitHub + Mintlify. All 9 build plan phases done.

| Phase | Task | Status |
|---|---|---|
| 1 | Create docs/, content/, pipeline/transcripts/ folders | ✅ |
| 2 | Update lesson-synthesis + lesson-landing templates to MDX | ✅ |
| 3 | Write 5 new templates (exercise, source-viewer, YT script, Instagram, article) | ✅ |
| 4 | Rust School session 1–4 docs (landing + exercise pages) | ✅ Session 1 also has lesson.mdx |
| 5 | Landing pages — Learn Rust, Rust School, Rust Solana, AI, AI Tooling | ✅ |
| 6 | generate.mjs + intake form transcript_status fix for text sources | ✅ |
| 7 | mint.json nav config + docs/index.mdx home page | ✅ |
| 8 | ARCHITECTURE.md rewritten | ✅ |
| 9 | HANDOFF.md + ENGINEERING-HANDOFF.md updated | ✅ |

---

## Phase 1 — Lesson Content (Rust School)

| # | Task | Status | Blocked By |
|---|---|---|---|
| 1.1 | Session 1 — transcript | ✅ session-1-transcript.txt | — |
| 1.2 | Session 1 — lesson.mdx written | ✅ docs/learn-rust/rust-school/session-1/lesson.mdx | — |
| 1.3 | Session 1 — exercise.mdx written | ✅ | — |
| 1.4 | Session 1 — validated by learner | ⬜ | Learner completes exercise |
| 1.5 | Sessions 2–4 — transcripts | 🚫 Blocked | User pastes Google Drive recordings |
| 1.6 | Sessions 2–4 — lesson.mdx written | 🚫 Blocked | 1.5 |
| 1.7 | Mintlify CLI installed + site connected to GitHub | 🚫 Blocked | User action: npm install -g mintlify |

---

## Phase 2 — Content System (YouTube scripts, articles, Instagram)

⬜ Not started — generate.mjs is ready, waiting on transcript content to generate from

---

## Phase 3 — Learning Rust for Solana (17 lessons)

⬜ Not started — depends on Rust School sessions 1–4 complete

---

## Phase 4 — Payment Agent Build

⬜ Not started — depends on Phase 3

---

## Phase 5 — Next Topic Setup

⬜ Not started — depends on Phase 4

---

## Phase 6 — Voice Tutor

🚫 Parked — revisit after Phase 3
