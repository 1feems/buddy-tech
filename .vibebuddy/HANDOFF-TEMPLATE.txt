# Task / Feature Name

## Summary
Short overview of what was worked on and current status.

---

## Completed

---

## In Progress

---

## Blockers

---

## Next Steps

---

## Scoping Buddy / PM Task Workflow

Use this section as the PM resume layer. It tells the next LLM what to do, where to pick up, and how to feed Scoping Buddy with better task data.

When work is unfinished, multi-step, or likely to continue across sessions, write the next work as scoped tasks instead of loose notes.

### Task Writing Rules

Each task should include:

- **Task Type** — use one of the standard types below.
- **Task** — concrete action, written as a step.
- **Estimate** — expected minutes.
- **Done When** — observable completion condition.
- **Target Files / Artifacts** — exact paths when known.

Task types to use:

| Task Type | Example | Why It Matters |
|---|---|---|
| Approval | Approve template | Usually short, human decision |
| Spec Writing | Write design/spec doc | Writing + decision capture |
| Plan Writing | Write implementation steps | Scope decomposition |
| Template Promotion | Move draft into canonical template | Careful merge/update work |
| Content Application | Apply generated guide to lesson | Copy/adapt/format |
| Handoff | Update resume notes | Session continuity |
| Verification | Check files/paths/headings | Completion proof |

Canonical Scoping Buddy learning doc:

`/Users/feems/Desktop/scoping-buddy/docs/product/task-type-learning-template.md`

### Necessary Docs

For Scoping Buddy task/handoff work, use only the docs needed for the current action. Do not reread the full project unless the task asks for architecture, product redesign, or debugging.

Use these docs:

| Doc | Use When |
|---|---|
| `/Users/feems/Desktop/scoping-buddy/docs/product/task-type-learning-template.md` | Naming task types, writing estimates, or improving scoping data |
| `/Users/feems/Desktop/scoping-buddy/docs/handoffs/focused-build-scope-template.md` | Turning multi-step work into PM-style task blocks |
| `.vibebuddy/SCOPING-LEARNINGS.md` | Recording or reviewing estimate-vs-actual data for this project |
| `HANDOFF.md` | Finding the current project state, decisions, unfinished work, and resume paths |
| `.vibebuddy/HANDOFF-TEMPLATE.md` | Formatting new handoff sections consistently |

Do not read Scoping Buddy implementation files (`server.mjs`, `public/app.js`, CSS, Electron files) unless the user explicitly asks to change or debug Scoping Buddy itself.

### Handoff Task Block

Use this format when the next session should pick up scoped work:

| # | Task Type | Task | Estimate | Done When | Target Files / Artifacts |
|---|---|---|---:|---|---|
| 1 | [Task Type] | [Concrete next action] | [Xm] | [Observable finish condition] | `[path]` |
| 2 | [Task Type] | [Concrete next action] | [Xm] | [Observable finish condition] | `[path]` |

**Out of scope:** [What not to drift into.]

**Immediate next decision:** [Approval/question/blocker, if any.]

### Running Scoping Buddy

When the user says **"Run Scoping Buddy with these tasks"**, treat it as a use-the-tool request, not a build-the-tool request.

Default process:

1. Start or confirm the external Scoping Buddy app is running from `/Users/feems/Desktop/scoping-buddy` at `http://127.0.0.1:4321`.
2. Convert the handoff task block into an approved-session JSON for `~/Library/Application Support/Scoping Buddy/inbox/`.
3. Keep the existing Scoping Buddy design and functionality. Do not modify Scoping Buddy code unless the user explicitly asks to change Scoping Buddy itself.
4. If estimate tracking is active, update `.vibebuddy/SCOPING-LEARNINGS.md` with estimate-vs-actual notes.
5. If unfinished tasks or approval decisions remain, update `HANDOFF.md` with the next handoff task block.
6. Stop after the tool is ready. Do not redesign, rebuild, or over-explain.

Prompt template:

```text
Run Scoping Buddy with these tasks.
Use a [TIME]-minute timer.
Keep the existing Scoping Buddy design.
Use the handoff task block and task types.
Update HANDOFF.md with the task list so we can resume later.
Log estimates in .vibebuddy/SCOPING-LEARNINGS.md.
Do not modify Scoping Buddy itself.
```

---

## Important Files

---

## Notes

---

## Known Issues

---

## Setup / Run Instructions
