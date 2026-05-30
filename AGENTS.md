# Agent Instructions — Buddy Tech

Read `CLAUDE.md` first. It is the shared project instruction file for Claude, Codex, and other agents.

## Feature / Change Request Workflow

When the user asks for a new feature, product idea, workflow change, or meaningful template/content-system change, explain the current phase before doing the work:

- **Brainstorm Phase** — exploring the idea; no code or official workflow docs change yet. Output belongs in conversation notes or Superpowers brainstorm artifacts.
- **Spec Phase** — the feature is worth defining. Write the design to `docs/superpowers/specs/YYYY-MM-DD-feature-design.md`.
- **Plan Phase** — the design is approved. Write the build plan to `docs/superpowers/plans/YYYY-MM-DD-feature-implementation.md`.
- **Build Phase** — implement from the approved plan using the relevant Superpowers skills and tests.
- **Docs/Handoff Phase** — only after the feature or workflow is real, update `ARCHITECTURE.md`, `pipeline/PIPELINE.md`, `HANDOFF.md`, or other official docs.

Before changing files, state the task, approach, and where the output belongs. Do not put raw brainstorm ideas directly into `HANDOFF.md`.
