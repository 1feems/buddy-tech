# Kanban — Local Mirror
_Session 4 snapshot. Fetched from Notion once at session start. Push updates to Notion at end of session._
_Last synced: 2026-05-19_

> **Rule:** Only mark Complete when step-completion-log.md has an artifact entry.
> Do not guess — verify.

---

## Session 4 Work Queue (today's focus)

| # | Task | Status | Owner |
|---|---|---|---|
| S1 | Build kanban-local.md | ✅ Done | Claude |
| S2 | `supabase db push` — create tables on remote DB | Blocked | You — needs `npx supabase login` first |
| S3 | Checklist 1 — merge COURSE.md + OUTLINE.md | Done | Claude |
| S4 | Checklist 2 — merge CONTEXT.md into HANDOFF.md | Done | Claude |
| S5 | Checklist 3 — remove YouTube URL table from HANDOFF.md | Done | Claude |
| S6 | Checklist 9 — git init + .gitignore | Done | Claude |
| S7 | Checklist 11 — intake form -> POST to Supabase | Done | Claude |
| S8 | End-of-session push — update Notion Kanban + docs + commit | Done | Claude |

---

## Repo Cleanup Checklist (from HANDOFF.md)

| # | Task | Status | Notes |
|---|---|---|---|
| 1 | Merge COURSE.md + OUTLINE.md | Done | OUTLINE.md archived |
| 2 | Merge CONTEXT.md into HANDOFF.md | Done | CONTEXT.md archived |
| 3 | Remove YouTube URL table from HANDOFF.md | Done | Points to youtube-sources.csv |
| 4 | Kill duplicate workflow-status | ✅ Done | scoping-buddy/ copy archived |
| 5 | Archive root architecture.html | ✅ Done | weblayout/public/ is canonical |
| 6 | Rename rust.rtf + provenance note | ⬜ Parked | Keep at root for now |
| 7 | Create Supabase migration file | ✅ Done | supabase/migrations/20260519000000_init.sql |
| 8 | Add startup docs to weblayout/ + scoping-buddy/ | ⬜ Todo | One-liner README with start command |
| 9 | git init at project root + .gitignore | Done | Initial commit 693ddfd |
| 10 | Build Supabase tables (supabase db push) | Blocked | User runs: npx supabase login + link + db push |
| 11 | Update intake form -> POST to Supabase | Done | POSTs to sources table via REST API |
| 12 | Retire Notion Sources DB | Blocked | Blocked by 10 |

---

## Phase 0 — Infrastructure Setup

| # | Task | Status | Notion URL |
|---|---|---|---|
| 0.1 | Notion workspace created | ✅ Done | https://www.notion.so/Buddy-Tech-3644d68c3567800c98a8c2948011eca4 |
| 0.2 | Notion MCP connected | ✅ Done | — |
| 0.3 | Project Build Board (Kanban) | ✅ Done | https://www.notion.so/76e12bf441fa4414ab2066611d35656f |
| 0.4 | Kanban schema — 7 status columns + 6 fields | ✅ Done | collection://093f36ec-14d5-4b1c-a562-72139f7c92e2 |
| 0.5 | Production Board (lesson Kanban) | ✅ Done | collection://a398f938-5f8d-405c-99ab-079d86beaa0a |
| 0.6 | Project Scope — Full PM View | ✅ Done | https://www.notion.so/3644d68c3567813b95a5c993a60cfaa1 |
| 0.7 | PRD — Product Requirements | ✅ Done | https://www.notion.so/3644d68c356781e48888e831a065f6e5 |
| 0.8 | Design Doc — System Architecture | ✅ Done | https://www.notion.so/3644d68c35678140a19ec21cefab3a7e |
| 0.9 | Session Recaps page + Build Day 1 recap | ✅ Done | https://www.notion.so/3644d68c356781f6bde8c84c9f37487c |
| 0.10 | Architecture — Roles & Workflow page | ✅ Done | https://www.notion.so/3644d68c35678146a36cff83dfd2c5b7 |
| 0.11 | YouTube Link Portal | ✅ Done | https://www.notion.so/3644d68c356781099fffcb89fd411c58 |
| 0.12 | YouTube Sources DB (5 of 8 Phase 1 links) | 🔄 Partial | https://www.notion.so/650738cadec547a1a905b631ce68d32d — Lessons 3, 5, 6 URLs MISSING |
| 0.13 | Lesson 1 shell page | ✅ Done | https://www.notion.so/3644d68c356781c4a5cdf95419be40b7 — shell only, no content |
| 0.14 | youtube-sources.csv (local backup) | ✅ Done | buddy tech/youtube-sources.csv |
| 0.15 | AGENT-INSTRUCTIONS.md updated | ✅ Done | buddy tech/.vibebuddy/AGENT-INSTRUCTIONS.md |
| 0.16 | PROJECT.md updated | ✅ Done | buddy tech/.vibebuddy/PROJECT.md |
| 0.17 | All 16 lesson pages created | 🔄 1/16 | Only Lesson 1 shell exists |

**Phase 0: 15/17 complete (0.12 partial, 0.17 partial)**

---

## Phase 1 — Lesson System Build

| # | Task | Status | Blocked By |
|---|---|---|---|
| 1.1 | Lesson 1 — transcript pulled | ⬜ Not Started | — (go ahead given last session) |
| 1.2 | Lesson 1 — content written | ⬜ Not Started | 1.1 |
| 1.3 | Lesson 1 — pushed to Notion | ⬜ Not Started | 1.2 |
| 1.4 | Lesson 1 — validated by learner | ⬜ Not Started | 1.3 |
| 1.5 | Lessons 2–8 generated + pushed | ⬜ Not Started | 1.4 |
| 1.6 | Full study loop tested end-to-end | ⬜ Not Started | 1.5 |

**Phase 1: 0/6 complete**

---

## Phases 2–6

| Phase | Name | Status |
|---|---|---|
| Phase 2 | Content System Build | ⬜ Not started — depends on Phase 1 |
| Phase 3 | Study: Curriculum 1 (Rust + Solana) | ⬜ Not started |
| Phase 4 | Payment Agent Build | ⬜ Not started |
| Phase 5 | Next Topic Setup | ⬜ Not started |
| Phase 6 | Voice Tutor | 🚫 Parked — revisit after Phase 3 |

---

## End-of-Session Push Checklist

When session work is done, push these updates to Notion before closing:

- [ ] Mark completed Repo Cleanup items as Done on Project Build Board
- [ ] Add Session 4 recap to Session Recaps page
- [ ] Update HANDOFF.md — Current State + Next Session
- [ ] Update CONTEXT.md — Current State + Unblocked Now
- [ ] Update workflow-status.md if any phases changed
- [ ] Update step-completion-log.md with artifacts for anything completed today
