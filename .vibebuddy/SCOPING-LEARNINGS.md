# Scoping Learnings — Buddy Tech

## Purpose

Track estimated vs actual task times so Scoping Buddy can learn better estimates by task type.

Use this as a scoping log. Each entry should capture:

- the task type;
- the estimate made before work started;
- the actual time after the task finishes;
- notes explaining why the task was faster or slower than expected.

Hermes can later analyze this file across projects to identify repeatable estimation rules.

---

## Entries

### 2026-05-29 — Promote Study Guide Template

**Scope card:** `.vibebuddy/current-scope.json`

| Task Type | Task | Estimate | Actual | Notes |
|---|---|---:|---:|---|
| Approval | Confirm `study-guide-template-draft-v2.md` as the canonical study guide template | 5 min |  |  |
| Writing | Write `docs/superpowers/specs/2026-05-29-study-guide-template-design.md` | 10-15 min |  |  |
| Planning | Write `docs/superpowers/plans/2026-05-29-study-guide-template-implementation.md` | 10 min |  |  |
| Content application | Apply Rust School Session 2 guide to `lessons/rust-school/session-2/04-learning-guide.md` | 10-15 min |  |  |
| Content application | Apply Rust Data Types guide to `lessons/rust-for-solana/lesson-1/04-learning-guide.md` | 10-15 min |  |  |
| Template promotion | Promote template to `templates/LEARNING-GUIDE-TEMPLATE.md` | 10-15 min |  |  |
| Handoff | Update `HANDOFF.md` with canonical paths and completed changes | 5-10 min |  |  |

**Initial total estimate:** 60 minutes timeboxed, 60-85 minutes likely range.

**Out of scope:**

- Do not redesign the study guide template.
- Do not regenerate either guide from scratch.
- Do not edit unrelated lesson files.
- Do not update Notion, Supabase, or Electron.

## Patterns Noticed

- Copy/adapt work should be scoped separately from writing and planning work.
- Template promotion is its own task type because it may require reconciling old instructions with the approved new format.
- Handoff updates should be explicitly estimated instead of treated as free cleanup.

## Candidate Scoping Rules

- Approval checkpoint: usually 5 minutes.
- Short spec doc: usually 10-15 minutes.
- Short implementation plan: usually 10 minutes.
- Copy/adapt existing content into a known target file: usually 10-15 minutes per file.
- Template promotion from an approved draft: usually 10-15 minutes if no redesign is allowed.
- Handoff update: usually 5-10 minutes.

---

## Workflow Audit

### 2026-05-29 — "Run Scoping Buddy With These Tasks" Drift

**User intent:** Use the existing Scoping Buddy experience to load a real task list, estimate it, run a timer, and collect actual-time data for future scoping.

**Actual behavior:** The agent first used the wrong embedded Scoping Buddy copy, then drifted into explaining/reworking workflow and UI before finding the real external Scoping Buddy app.

**Evidence:**

- Wrong app used first: `scoping-buddy/` inside this Buddy Tech repo.
- Real app found later: `/Users/feems/Desktop/scoping-buddy`.
- Real app launcher: `/Users/feems/Desktop/Scoping Buddy.command`.
- Real app session inbox: `~/Library/Application Support/Scoping Buddy/inbox/`.
- Correct session payload created at `.vibebuddy/scoping-buddy-session-promote-study-guide.json`.
- Correct session copied to `~/Library/Application Support/Scoping Buddy/inbox/buddy-tech-promote-study-guide-2026-05-29.json`.
- Old embedded copy deleted to prevent future confusion: `scoping-buddy/` and `export-site/scoping-buddy/`.

**Root causes:**

1. **Tool identity ambiguity:** The repo contained an old embedded Scoping Buddy and the desktop had the real Scoping Buddy app. The agent did not verify the canonical app before launching.
2. **Verb ambiguity:** "Run Scoping Buddy" was treated partly as "use the tool" and partly as "improve/build the tool."
3. **No stop condition:** When the UI did not match the user's expected design, the agent tried to adjust the wrong app instead of stopping to locate the canonical app.
4. **Task-type failure:** The agent did not initially classify the request as `Tool Launch + Session Payload`, so it over-scoped into product/workflow design.
5. **Missing canonical rule:** Handoff did not clearly say Scoping Buddy is external at `/Users/feems/Desktop/scoping-buddy`.

**Corrected workflow:**

When the user says "Run Scoping Buddy with these tasks":

1. Treat the task type as `Tool Launch + Session Payload`.
2. Confirm or start `/Users/feems/Desktop/scoping-buddy/server.mjs`.
3. Do not use any project-local `scoping-buddy/` folder.
4. Create a session JSON with:
   - `title`
   - `plannedMinutes`
   - `tasks[]` with `id`, `title`, `estimatedMinutes`, and `doneWhen`
   - `workPath`
   - `workType`
5. Copy it to `~/Library/Application Support/Scoping Buddy/inbox/`.
6. Update `HANDOFF.md` only if the tasks must survive the session.
7. Update this scoping log if estimates/actuals are being collected.
8. Stop. Do not modify Scoping Buddy code unless explicitly asked.

**Task types to name for future learning:**

| Task Type | What It Means | Example From This Session |
|---|---|---|
| Tool Launch | Start/confirm a local tool | Start real Scoping Buddy |
| Session Payload | Create tool-ready task data | Write approved-session JSON |
| Approval | Human yes/no decision | Approve study guide template |
| Spec Writing | Capture approved design | Write study-guide spec |
| Plan Writing | Write implementation steps | Write study-guide plan |
| Content Application | Apply existing content to target files | Apply two generated guides |
| Template Promotion | Move a draft into canonical template location | Update `templates/LEARNING-GUIDE-TEMPLATE.md` |
| Handoff | Record resume state | Update `HANDOFF.md` |
| Scoping Log | Record estimates/actuals | Update `.vibebuddy/SCOPING-LEARNINGS.md` |

**New guardrail:** If a tool's UI/design does not match the user's expectation, stop and verify the canonical tool path before editing any files.

### 2026-05-29 — Scoping Buddy Task Update Bug

**User intent:** Update the task list quickly without spending another long setup/debugging cycle.

**Actual bug:** The browser page could appear empty or stale because the HTTP server and client were not designed for fast task updates.

**Evidence:**

- Server endpoint: `/api/inbox`.
- App URL: `http://127.0.0.1:4321/`.
- Launcher: `/Users/feems/Desktop/Scoping Buddy.command`.
- The launcher was checking `/api/projects`, which this server does not provide.
- The server selected inbox JSON by sorted filename instead of latest modified file.
- The browser client remembered a loaded session and skipped changed payloads.

**Fix applied:**

- `/Users/feems/Desktop/scoping-buddy/server.mjs` now selects the newest inbox JSON by `mtimeMs`.
- `/Users/feems/Desktop/scoping-buddy/public/app.js` now compares payload fingerprints and reloads changed payloads when the session is ready/ended.
- `/Users/feems/Desktop/Scoping Buddy.command` now checks `/api/inbox` for health.

**Verification:**

- `npm test` passed in `/Users/feems/Desktop/scoping-buddy`.
- `npm run check` passed in `/Users/feems/Desktop/scoping-buddy`.
- `curl http://127.0.0.1:4321/api/inbox` returned the current education-template task payload.

**New guardrail:** A task-list update should only require writing/copying one JSON payload into the Scoping Buddy inbox. Do not change session IDs, use filename hacks, clear browser storage, or rebuild UI for normal task updates.
