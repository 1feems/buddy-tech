# Agent Instructions — Buddy Tech

> For any operator working on this project: Claude, Codex, Hermes, or others.
> Read this first. Then read the files listed under "Before Starting."

---

## What This Project Is

Buddy Tech is a topic-agnostic learning infrastructure.
It structures any subject into lessons, exercises, and content.
The first curriculum is Rust + Solana — goal: build a payment-accepting agent.

There are two separate areas:
- **Build side** — building the infrastructure itself (Kanban, PM docs, tooling, lesson pages)
- **Learning side** — the actual curriculum content (lessons, exercises, source material)

---

## Before Starting Any Session

Read these in order:

1. `HANDOFF.md` — full project context, constraints, decisions made, cleanup checklist
2. `.vibebuddy/ENGINEERING-HANDOFF.md` — last session's completed work, blockers, next steps
3. `workflow-status.md` — phase checklist (what's done vs not)
4. `step-completion-log.md` — verified completions with real artifacts

Do not start work without reading these. Do not update the Kanban without checking the completion log.

---

## Types of Work in This Project

### Research & Source Work
Pulling transcripts from YouTube, extracting PDFs, gathering Solana/Anchor docs.
- Source videos are in the YouTube Sources database in Notion
- Transcripts use `youtube-transcript-api` Python package (public captions only)
- PDF source: `rust/Building bitcoin in Rust.pdf`
- Output goes to: local file first, then inform lesson generation

### Lesson Generation
Writing lesson content from source material (transcript or PDF).
- Every lesson follows `LESSON-TEMPLATE.md` exactly
- System prompt is in `PROMPT.md`
- Reading level: 10th grade — plain English, analogy + code + Solana connection per concept
- Do not generate without a transcript — YouTube is the primary source
- Validate Lesson 1 before generating any others

### Build & Platform Work
VS Code exercises, Rust code, Solana programs, VibeBuddy desktop app.
- Exercises live in VS Code — keep them minimal and runnable
- Solana work is Phase 4 — do not start until all 16 lessons are studied
- VibeBuddy is a separate app, not part of the Notion workspace

### Notion & PM Work
Managing Kanban cards, pushing lesson content to Notion, writing session recaps.
- All Notion updates require a real artifact in `step-completion-log.md` first
- Kanban: https://www.notion.so/76e12bf441fa4414ab2066611d35656f
- Lesson pages live under Learning Rust for Solana in Notion

### Link Intake
User logs new source links via `weblayout/public/index.html` (open directly in browser — no server needed).
- User fills the table (URL, Title, Type, Course, Lesson, What is it, Content, Notes), hits **Submit ↗**
- Page generates a paste-ready JSON payload — user pastes it into Claude Code chat
- Claude reads the payload and logs each row to the correct Notion source database via MCP:
  - Course "Rust + Solana" → collection://7d74cab6-5b22-4792-9144-b35cc1ffd59a
  - Course "AI Tooling"    → collection://573e2191-5445-41d1-a07f-213aad6fa6ee
- Set Status = "Unread" on every new row; use url as Title if title is blank

### Content Work
Instagram captions and YouTube weekly summaries from completed lessons.
- Do not generate content until the lesson's 3 Outcome Checks are passed
- Content follows the learner's own words where possible — not generic summaries

---

## Constraints (Apply to All Operators)

- Reading level: 10th grade on all learner-facing content
- Source first: never invent lesson content — always pull from transcript or PDF
- One lesson at a time until Lesson 1 is validated end-to-end
- Scope before building — pick one card, confirm timebox, list out of scope
- Update `CONTEXT.md` at session end with current state

---

## Notion Workspace

Home: https://www.notion.so/Buddy-Tech-3644d68c3567800c98a8c2948011eca4

| Page | URL |
|---|---|
| Project Build Board (Kanban) | https://www.notion.so/76e12bf441fa4414ab2066611d35656f |
| Project Scope | https://www.notion.so/3644d68c3567813b95a5c993a60cfaa1 |
| Architecture — Roles & Workflow | https://www.notion.so/3644d68c35678146a36cff83dfd2c5b7 |
| Learning Rust for Solana | https://www.notion.so/Learning-Rust-for-Solana-3644d68c35678129a992d4e608df468e |
| Lesson 1 — Setup + Variables | https://www.notion.so/3644d68c356781c4a5cdf95419be40b7 |
| Production Board | https://www.notion.so/adf2a57211b049729f191412340f89d7 |
| YouTube Link Portal | https://www.notion.so/3644d68c356781099fffcb89fd411c58 |
| Rust + Solana Sources | https://www.notion.so/f1b459c6ea9b4a6f9fa36919ab7ad64d |
| AI Tooling Sources | https://www.notion.so/0a794a20d69648f5b392341047d6a59e |

---

## Before Stopping

1. Update the active card in `.vibebuddy/cards/`
2. Write what changed and the next step in `.vibebuddy/sessions/latest.md`
3. Update `CONTEXT.md` — current state + unblocked work sections only
4. If you are Claude: update `HANDOFF.md` with full session context
