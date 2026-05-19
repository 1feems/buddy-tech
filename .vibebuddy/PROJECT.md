# Project: Rust for Solana — Payment Agent Course

## Purpose

Teaching a non-technical founder Rust and Solana so they can build payment-accepting agents on Solana. The course is 16 lessons across two phases. Every lesson connects directly to the goal of deploying a Solana program that an AI agent can call to accept, hold, and release payments.

## What Exists

| File / Folder | What It Is |
|---|---|
| `OUTLINE.md` | 16-lesson course outline — source of truth for lesson titles and goals |
| `COURSE.md` | Detailed map — goals, outcomes, chains for all 16 lessons |
| `LESSON-TEMPLATE.md` | Format every lesson follows — do not deviate |
| `LEARNING-GUIDE-TEMPLATE.md` | Learner fills in after each lesson |
| `PROMPT.md` | System prompt for lesson generation |
| `HANDOFF.md` | Full session handoff doc — read this every session |
| `rust.rtf` | Phase 1 primary source — 16-lesson Rust video transcript |
| `rust/Building bitcoin in Rust.pdf` | Phase 1 supplement — blockchain Rust examples |
| `skills/` | Skills for Hermes/Codex/Claude — PDF extractor, YouTube transcript, etc. |
| `.vibebuddy/` | Scope system — cards, sessions, workboard |

## Notion Workspace

Course lives in Notion. Home page: https://www.notion.so/3644d68c356781729f15f56d7fc1971c

Key pages:
- **Home** — north star, progress tracker, resource tables
- **Production Board** (Kanban) — tracks all 16 lessons through production stages
- **Project Scope** — full scope, timeline, success criteria
- **Phase 1** (Lessons 1–8) — Rust fundamentals
- **Phase 2** (Lessons 9–16) — Solana fundamentals

Production stages: Backlog → Source Ready → Lesson Written → In Notion → Social Ready → Complete

## Tool Roles

| Tool | Role |
|---|---|
| Claude (Claude Code) | Tutor, lesson generator, Notion builder, project manager |
| Codex | Coding co-pilot during exercises + VibeBuddy app builder |
| Hermes | Source fetching — YouTube transcripts, PDFs, Solana/Anchor docs |
| Notion | Curriculum home, production board, daily study environment |
| VibeBuddy | Session scope manager — keeps sessions small and focused |

## Current State

See HANDOFF.md for up-to-date session state. Always read HANDOFF.md first.

## Default Start Rule

1. Read HANDOFF.md
2. Read .vibebuddy/WORKBOARD.md
3. Pick or create one VibeBuddy card
4. Confirm scope before building anything

## Scoping Buddy Memory Contract
This folder is local project memory for scoped work sessions.

Minimum files:
- `PROJECT.md`: project identity and memory rules
- `WORKBOARD.md`: active scoped work and parked ideas
- `cards/`: saved scope cards
- `sessions/latest.md`: most recent saved session

## Commit Policy
Undecided. Treat `.vibebuddy/` as local-only until the human chooses whether project memory should be committed.
