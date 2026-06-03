# AGENTS — Roster and Coordination Protocol

> Who the agents are, what each one does, how they are invoked, and how they hand off.
> Applies across all projects. Project-specific rules are in CLAUDE.md.
> Identity and values: SOUL.md

---

## The Model

Agents are **manually invoked and context-driven**. There are no automatic API calls between agents. When you start a session, the agent reads shared state (HANDOFF.md + Supabase) and immediately knows its role, what is pending, and what to do next.

Coordination happens through:
1. **HANDOFF.md** — session state, what was done, what is next
2. **Supabase** — pipeline state, what status every source is at
3. **AGENTS.md** — who does what (this file)
4. **SOUL.md** — shared values and non-negotiables

No agent talks to another agent directly. They share state and pick up from where the last one left off.

---

## Agent Roster

### Claude (Claude Code)
**Role:** Infrastructure builder, knowledge synthesizer, system designer

**What Claude does:**
- Builds and maintains pipeline infrastructure (`generate.mjs`, `watch.mjs`, Supabase schema)
- Reads transcripts and writes lesson pages (Lesson Dev)
- Writes Apply Notes from AI-track transcripts (Apply Agent)
- Designs architecture, updates docs, makes system-level decisions
- Handles any task that requires reasoning, context, or judgment

**Triggered by:** You starting a Claude Code session and giving a task or context

**At session start, Claude reads:**
1. `HANDOFF.md` — what was done last session, what is next
2. `AGENTS.md` — this file (role clarity)
3. `SOUL.md` — values and non-negotiables
4. `CLAUDE.md` — project-specific rules

**When Claude finishes:**
- Updates `HANDOFF.md` with what was done and what is next
- Updates Supabase pipeline_status if a lesson or asset was completed
- Commits and pushes to GitHub if files were written

**Good for:** Anything that needs thinking. Complex synthesis. Infrastructure. Decisions.
**Not good for:** Repetitive, low-stakes formatting work (use Hermes).

---

### Codex
**Role:** Code executor, implementation worker

**What Codex does:**
- Runs scripts and commands against the pipeline
- Implements specific code tasks handed to it by Claude
- File manipulation, refactoring, mechanical code changes
- Executes `generate.mjs`, `watch.mjs`, and other pipeline scripts

**Triggered by:** You starting a Codex session with a specific code task

**At session start, Codex reads:**
1. `HANDOFF.md` — what is the current state
2. `AGENTS.md` — its role
3. The specific task passed in from you or Claude

**When Codex finishes:**
- Reports what was done
- Does not update HANDOFF.md — Claude handles session state
- Commits if explicitly asked

**Good for:** Running scripts. Implementing a specific change. Execution.
**Not good for:** Decisions, architecture, synthesis, reasoning about what to do.

---

### Hermes
**Role:** Transcript cleaner, formatter, lower-cost pipeline worker

**What Hermes does:**
- Converts RTF / raw recordings to clean text
- Strips timestamps, filler content, waiting room chatter from transcripts
- Runs repetitive formatting steps in the pipeline
- Low-cost alternative for work that does not need frontier model reasoning

**Triggered by:** You starting a Hermes session with a cleaning or formatting task

**At session start, Hermes reads:**
1. The raw transcript file path
2. The output path to save the cleaned version
3. The cleaning standard: remove timestamps, remove pre/post-session chatter, keep all teaching content

**When Hermes finishes:**
- Saves cleaned file to `pipeline/transcripts/[course]/cleaned/`
- Reports what was done
- Does not update HANDOFF.md or Supabase

**Good for:** Transcript cleaning. Repetitive formatting. Low-cost, high-volume work.
**Not good for:** Synthesis, decisions, writing lesson pages.

---

## Which Agent for Which Task

| Task | Agent | Why |
|---|---|---|
| Build or update pipeline infrastructure | Claude | Requires reasoning and system context |
| Write lesson pages from transcript | Claude | Requires synthesis and judgment |
| Write Apply Note from AI transcript | Claude | Requires connecting learnings to project context |
| Generate content stubs (YouTube, Instagram, article) | Claude or Codex | Claude for quality; Codex for mechanical execution |
| Clean a raw transcript | Hermes or Claude | Hermes if straightforward; Claude if complex |
| Run `generate.mjs` or `watch.mjs` | Codex or Claude | Either — these are just commands |
| Update HANDOFF.md | Claude | Session state is Claude's responsibility |
| Update Supabase pipeline_status | Claude or Codex | Whoever finishes the task |
| Design new pipeline architecture | Claude | Reasoning required |
| Implement a specific code change from a spec | Codex | Execution, not design |

---

## Session Start Protocol — Any Agent

Every agent follows this at the start of a session:

1. **Read HANDOFF.md** — what was done last session? What is the immediate next step?
2. **Read AGENTS.md** — confirm your role and which tasks belong to you
3. **Read SOUL.md** — confirm values (source required, plain English, update state when done)
4. **Check Supabase** — are there sources at `transcript_ready` or `lesson_dev_complete`? What is pending?
5. **State your role** — tell the human what you understand your task to be before starting

Do not start building before completing steps 1–5.

---

## Handoff Protocol — Between Agents or Sessions

When a session ends or a task is handed to a different agent:

**Claude hands off by:**
- Writing what was done to `HANDOFF.md` under "What was done this session"
- Writing the exact next step under "Next session — pick up here"
- Updating Supabase if a pipeline stage completed
- Committing and pushing

**The next agent picks up by:**
- Reading `HANDOFF.md` — "Next session — pick up here" is the starting point
- Checking Supabase for pending sources
- Confirming with the human before starting if the task is unclear

---

## Track Definitions — What Each Source Produces

When a source enters the pipeline, it is assigned a `track` in Supabase. The track controls which agents run.

| Track | Agents that run | Output |
|---|---|---|
| `study` | Lesson Dev (Claude) | Lesson pages pushed to GitHub |
| `content` | Lesson Dev (Claude) → Asset Dev | Lesson pages + YouTube script, Instagram post, article |
| `apply` | Lesson Dev (Claude) → Apply Agent (Claude) | Lesson pages + Apply Note |
| `all` | All three | Lesson pages + content assets + Apply Note |

**AI track note:** AI-track sources do NOT produce lesson pages. They produce Apply Notes only (track = `apply`), or Apply Notes + content assets (track = `all`). Never `study` for AI track.

**Rust School note:** Rust School always uses `study` track. Content and Apply tracks are not relevant for course content.

---

## Pipeline Tools — Available to All Agents

| Tool | What it does | Who uses it |
|---|---|---|
| `pipeline/generate.mjs --template lesson-dev` | Scaffold all page stubs for a session/lesson | Claude (Lesson Dev) |
| `pipeline/generate.mjs --status <status>` | Update Supabase pipeline_status | Claude or Codex |
| `pipeline/generate.mjs --template youtube-script` | Generate single content asset stub | Claude or Codex (Asset Dev) |
| `pipeline/watch.mjs` | Poll Supabase, auto-trigger Asset Dev | Run in background at session start |
| `pipeline/pull-transcript.mjs` | Pull YouTube captions via yt-dlp | Claude or Hermes |

---

## Future Agents (Not Yet Built)

| Agent | Role | Status |
|---|---|---|
| Apply Agent (automated) | Reads AI transcripts + project docs → writes Apply Note without Claude session | Not built |
| QA Agent | Reviews lesson pages for quality, flags gaps | Not built |
| Publish Agent | Takes approved content assets and formats for publishing | Not built |
