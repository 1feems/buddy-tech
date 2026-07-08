# Claude — Project Instructions

> Auto-read by Claude Code at session start. Keep this short — full context is in HANDOFF.md.

## Read Order (Every Session)

1. `HANDOFF.md` — current state, constraints, decisions (single source of truth)
2. `ARCHITECTURE.md` — repo structure and pipeline overview
3. `docs/DOC-INVENTORY.md` — what every doc is for

## Session Defaults

- Read before building. Scope before implementing.
- 10th grade reading level on all lesson content — plain English, no jargon without defining it first
- No transcript = no lesson pages. Do not generate content from memory.
- Update `HANDOFF.md` at session end
- Commit + push to GitHub at session end

## Asset Dev Rule

When the user asks for a YouTube script, Instagram post, or article from a lesson:
1. Confirm the lesson pages exist before starting
2. Read the finished lesson pages — do not pull from transcripts directly
3. Generate content using the relevant template in `templates/`
4. Save to `content/scripts/youtube/`, `content/scripts/instagram/`, or `content/articles/`
5. Commit + push
6. Full workflow: `pipeline/ASSET-DEV.md`

## New Source Rule

When any source comes in (transcript, video, article, talk), read it first, then ask the user which outputs they want before building anything. Every output type has a template in `templates/` — check what exists and offer the options.

Possible outputs for any source:
- Study pages (overview, lesson recap, study guide, homework, exercise, synthesis)
- Apply Note (`docs/applied/`) — what can we use on the project?
- Content assets (YouTube script, Instagram, article, lesson plan) — queued for Hermes

For AI/practitioner sources, always ask — they may want study pages, an Apply Note, content assets, or all three. Do not assume Apply only.

## Feature / Change Request Workflow

When the user asks for a new feature, product idea, workflow change, or meaningful template/content-system change, explain the current phase before doing the work:

- **Brainstorm Phase** — exploring the idea; no code or official workflow docs change yet. Output belongs in conversation notes or Superpowers brainstorm artifacts.
- **Spec Phase** — the feature is worth defining. Write the design to `docs/superpowers/specs/YYYY-MM-DD-feature-design.md`.
- **Plan Phase** — the design is approved. Write the build plan to `docs/superpowers/plans/YYYY-MM-DD-feature-implementation.md`.
- **Build Phase** — implement from the approved plan using the relevant Superpowers skills and tests.
- **Docs/Handoff Phase** — only after the feature or workflow is real, update `ARCHITECTURE.md`, `pipeline/PIPELINE.md`, `HANDOFF.md`, or other official docs.

Before changing files, state the task, approach, and where the output belongs. Do not put raw brainstorm ideas directly into `HANDOFF.md`.

## Practice Session Rule

During any practice exercise session:

1. After explaining any error or concept, immediately log it to `lessons/solana/rust-for-solana/practice/qa-log.md` using this format:
   - **Q:** the question or error they hit
   - **Context:** which exercise, what they were trying to do
   - **A:** the explanation given
   - **Core insight:** one sentence — the thing that actually unstuck them
2. Update `learning-log.md` progress tracker + mistakes log in the same folder after each exercise.

**Why:** Q&A log feeds a future error-explanation extension. Learning log feeds game level design. Both are useless if not updated in the moment.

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
