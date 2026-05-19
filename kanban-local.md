# Kanban — Local Mirror
_Last updated: 2026-05-20 (Session 8)_

> **Rule:** Only mark Complete when step-completion-log.md has an artifact entry.
> Fetch from Notion at session start. Push updates at session end.

---

## Current Blockers (user action needed)

| # | Task | What's needed |
|---|---|---|
| B1 | Supabase tables | `npx supabase login` → `npx supabase link --project-ref sjpocroqycxdcwunuxch` → `npx supabase db push` |
| B2 | Mintlify live | `npm install -g mintlify` → `mintlify dev` to test locally → connect repo at mintlify.com |
| B3 | Sessions 2–4 lesson notes | Paste Google Drive recording transcripts into `pipeline/transcripts/rust-school/session-2.txt` etc. |

---

## Done — Sessions 7 + 8

| Task | Status | Artifact |
|---|---|---|
| Architecture redesign spec + build plan | ✅ | docs/superpowers/specs/ + plans/ |
| Folder structure — docs/, content/, pipeline/transcripts/ | ✅ | committed |
| 7 templates written (MDX + MD) | ✅ | templates/ |
| Rust School sessions 1–4 — index.mdx + exercise.mdx | ✅ | docs/learn-rust/rust-school/session-*/  |
| Session 1 — lesson.mdx from transcript | ✅ | docs/learn-rust/rust-school/session-1/lesson.mdx |
| Landing pages — Learn Rust, Rust School, Rust Solana, AI, AI Tooling | ✅ | docs/learn-rust/, docs/ai/ |
| generate.mjs pipeline script | ✅ | pipeline/generate.mjs |
| Intake form — transcript_status fix for text sources | ✅ | weblayout/public/app.js |
| mint.json nav config | ✅ | mint.json |
| docs/index.mdx home page | ✅ | docs/index.mdx |
| ARCHITECTURE.md rewritten | ✅ | ARCHITECTURE.md |
| HANDOFF.md + ENGINEERING-HANDOFF.md updated | ✅ | both files |
| All commits pushed to GitHub | ✅ | https://github.com/1feems/buddy-tech |

---

## Up Next (Claude — unblocked)

| # | Task | Notes |
|---|---|---|
| — | Nothing Claude-blocked right now | All open work requires user action (transcripts, Supabase, Mintlify) |

---

## Up Next (You — user)

| # | Task | Unblocks |
|---|---|---|
| U1 | `npx supabase db push` | Intake form → Supabase live |
| U2 | `npm install -g mintlify && mintlify dev` | Test docs site locally |
| U3 | Connect repo at mintlify.com | Public study site live |
| U4 | Paste Session 2 Google Drive transcript → `pipeline/transcripts/rust-school/session-2.txt` | lesson.mdx for Session 2 |
| U5 | Paste Sessions 3 + 4 transcripts (same pattern) | lesson.mdx for Sessions 3 + 4 |

---

## Parking Lot

- Instagram caption template (parked)
- YouTube weekly summary template (parked)
- Voice tutor — Phase 6 (parked until Phase 3 complete)
- Learning Rust for Solana — 17 lessons (not started, depends on Rust School)
- Notion Sources DB retirement (blocked by Supabase tables)
