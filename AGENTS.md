# Agent Instructions — Buddy Tech

> Auto-read at session start. Keep this short — full context is in HANDOFF.md.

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
- Update `HANDOFF.md` at session end
- Commit + push to GitHub at session end

## Feature / Change Request Workflow

When the user asks for a new feature, product idea, workflow change, or meaningful template/content-system change, explain the current phase before doing the work:

- **Brainstorm Phase** — exploring the idea; no code or official workflow docs change yet.
- **Spec Phase** — the feature is worth defining. Write the design to `docs/superpowers/specs/YYYY-MM-DD-feature-design.md`.
- **Plan Phase** — the design is approved. Write the build plan to `docs/superpowers/plans/YYYY-MM-DD-feature-implementation.md`.
- **Build Phase** — implement from the approved plan.
- **Docs/Handoff Phase** — only after the feature or workflow is real, update `ARCHITECTURE.md`, `pipeline/PIPELINE.md`, `HANDOFF.md`, or other official docs.

Before changing files, state the task, approach, and where the output belongs. Do not put raw brainstorm ideas directly into `HANDOFF.md`.

## Governance Rules

Rules that apply every session — no exceptions:

- **No duplicate pages or files** — check before creating. If it exists, update it.
- **No "final-final-v2" filenames** — one canonical file per thing. Archive the old one to `_archive/`.
- **Every feature gets its own folder** — no loose files at root except top-level docs.
- **Docs updated before implementation** — update HANDOFF.md first, then build.
- **Archive unused experiments** — anything not actively used goes to `_archive/`.

## Notion

All project tracking lives in Notion. Do not assume state — fetch it.
Home: https://www.notion.so/Buddy-Tech-3644d68c3567800c98a8c2948011eca4
