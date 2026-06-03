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
**Role:** Script writer, content creator, transcript cleaner

**What Hermes does:**
- Writes YouTube scripts from finished lesson pages
- Writes illustrative lesson plans from finished lesson pages
- Writes Instagram carousels and social posts
- Writes short-form article drafts
- Converts RTF / raw recordings to clean text
- Strips timestamps, filler content, waiting room chatter from transcripts

**Triggered by:** You starting a Hermes session — Hermes reads `content/queue/` for pending tasks

**At session start, Hermes reads:**
1. `AGENTS.md` — role and source type rules (this file)
2. `SOUL.md` — values (plain English, source required, no fabrication)
3. `content/queue/pending/` — what content tasks are waiting
4. The finished lesson pages listed in each task file — **never raw transcripts**

**Hermes content creation rule:** Hermes reads finished lesson pages only. Claude built the knowledge. Hermes creates content from it. If lesson pages do not exist for the requested source, Hermes waits — it does not read the raw transcript and improvise.

**When Hermes finishes:**
- Saves output to the correct `content/` folder
- Moves the task file from `content/queue/pending/` to `content/queue/done/`
- Does not update HANDOFF.md or Supabase

**Good for:** Script writing. Lesson plans. Social posts. Transcript cleaning. High-volume, repetitive content work.
**Not good for:** Synthesis, decisions, writing lesson pages, Apply Notes, system design.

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

## Source Types — Know What You Are Working With

Before any agent touches a source, it must know which type it is. Each type has different rules, different outputs, and different agents.

---

### Rust School
**What it is:** A live, instructor-led class. Sanjay teaches weekly sessions. There are real students. There is a class community (HerDAO). The transcript comes from a class recording — not a polished video.

**What this means for agents:**
- Transcripts contain live teaching, student questions, and real Q&A — all of this is valuable and should be preserved
- Homework is assigned by the instructor — agents do not invent it, they capture what was assigned
- Pages go to two places: 4 to `rust-journey` (public) and 2 to `buddy-tech/lessons/rust-school/`
- Content creation (YouTube scripts, lesson plans) is valid but is a separate creative task — do not mix it with building the study pages
- Rust School sessions are always numbered (Session 1, 2, 3...)

**Source format:** Class recording (Google Drive, RTF, MP4)
**Who cleans it:** Claude or Hermes
**Pages built:** 6 (overview, lesson recap, study guide, homework — to rust-journey; synthesis, exercise — to buddy-tech)
**Track:** `study` — always. Content assets are possible but are a separate Hermes task queued after pages are done.
**No Apply Notes** — Rust School is learning content, not project intelligence.

---

### rust-for-solana
**What it is:** A self-paced YouTube course (Trevor Sullivan + Let's Get Rusty). No live class. No instructor. Every concept connects directly to Anchor and Solana — this is the applied Rust track.

**What this means for agents:**
- Transcripts come from YouTube via yt-dlp — usually clean already
- No instructor-assigned homework — agents write exercises based on the content
- All pages go to `buddy-tech/lessons/rust-for-solana/`
- Lessons are numbered (Lesson 1, 2, 3...)
- Content creation (YouTube scripts, posts) is valid as a separate Hermes task

**Source format:** YouTube video (yt-dlp), or article
**Who cleans it:** Hermes (YouTube captions are usually clean enough)
**Pages built:** 3 (overview, lesson recap, lesson)
**Track:** `study` default. Can be `content` if you want assets made from it.
**No Apply Notes** — this is a course, not project intelligence.

---

### AI Track
**What it is:** Talks, conference sessions, podcasts, and articles about AI tools, patterns, and systems. Sources like Sandy Bhaumik's multi-agent orchestration talk. These are not Rust lessons — they are intelligence about how to build better systems.

**What this means for agents:**
- **No lesson pages** — ever. AI track is Apply only.
- Agents read the source and ask: "what from this can we use on the project?"
- Output is an Apply Note in `docs/applied/` — specific recommendations, named files, priorities
- Content creation (YouTube scripts, lesson plans, social posts) IS valid — breaking down a good AI talk for a general audience is a separate Hermes task queued after the Apply Note
- Sources can be talks, articles, podcast transcripts, or papers

**Source format:** YouTube, RTF, PDF, article
**Who cleans it:** Claude (context required to clean AI content well)
**Pages built:** None
**Track:** `apply` (Apply Note only) or `all` (Apply Note + content assets for Hermes)
**Apply Note is always written** — that is the point of this track.

---

## Track Definitions — What Each Source Produces

| Track | Agents that run | Output |
|---|---|---|
| `study` | Lesson Dev (Claude) | Lesson pages pushed to GitHub |
| `content` | Lesson Dev (Claude) → Hermes (Asset Dev) | Lesson pages + YouTube script, Instagram, article, lesson plan |
| `apply` | Claude (Apply Agent) | Apply Note in `docs/applied/` |
| `all` | Claude → Hermes | Lesson pages + Apply Note + content assets |

**Quick rule:**
- Rust School → always `study`. Hermes content tasks are separate and queued manually.
- rust-for-solana → `study` default. Add `content` if you want assets.
- AI track → `apply` always. Add `content` if the talk is worth a YouTube script or lesson plan.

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
