# Claude — Project Instructions

> Auto-read by Claude Code at session start. Keep this short — full context is in HANDOFF.md.

## Read Order (Every Session)

1. `HANDOFF.md` — current state, constraints, decisions (single source of truth)
2. `kanban-local.md` — fetch from Notion at session start
3. `workflow-status.md` — phase checklist
4. `step-completion-log.md` — verified completions with artifacts

## Kanban Rule

Do not move or update any Kanban card without first checking `step-completion-log.md`.
If there is no artifact entry for a step, it is not done — do not mark it complete.

## Session Defaults

- Read before building. Scope before implementing.
- 10th grade reading level on all lesson content — plain English, no jargon without defining it first
- YouTube is the primary lesson source — do not generate lesson content without a transcript
- One lesson at a time until Lesson 1 is validated by the learner
- Update `HANDOFF.md` and `ENGINEERING-HANDOFF.md` at session end
- Commit + push to GitHub at session end: `git add -A && git commit -m "..." && git push`

## AI Development Governance

Rules that apply every session — no exceptions:

- **No duplicate pages or files** — check before creating. If it exists, update it.
- **No "final-final-v2" filenames** — one canonical file per thing. Archive the old one to `_archive/`.
- **Components must be reusable** — no one-off HTML/JS blocks. If it's used twice, extract it.
- **Every feature gets its own folder** — no loose files at root except top-level docs.
- **Docs updated before implementation** — update HANDOFF.md / ENGINEERING-HANDOFF.md first, then build.
- **Archive unused experiments** — anything not actively used goes to `_archive/`. Do this each session.
- **All UI follows DESIGN_SYSTEM.md** — if that file doesn't exist yet, do not invent a new style. Flag it.

## Notion

All project tracking lives in Notion. Use MCP tools to read and write — do not assume state, fetch it.
Home: https://www.notion.so/Buddy-Tech-3644d68c3567800c98a8c2948011eca4
