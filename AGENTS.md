# AGENTS — Roster and Coordination Protocol

> Who the agents are, what each one does, how they are invoked, and how they hand off.
> Applies across all projects. Project-specific rules are in CLAUDE.md.
> Identity and values: SOUL.md

---

## The Model

The system is **intent-led**. You bring a written asset and tell Claude what you want. Claude (the Orchestrator) reads the right topic profile, matches the right specialist agent cards, and routes. One asset can produce multiple outputs across multiple tracks in one session.

### Two Layers

**Layer 1 — Orchestrator (Claude)**
Receives the written asset + user intent stated in plain English. Reads the topic profile, matches agent cards, routes to one or more specialist agents. Does not produce content directly — delegates.

**Layer 2 — Specialist Agents**
Three agents, each with one role. They don't know about each other. The orchestrator decides which ones run.

| Agent | Role | Card |
|---|---|---|
| Education Agent | Turns written assets into study and learning pages | `docs/agent-cards/education-agent.md` |
| Social Agent | Turns any asset or finished lesson into short-form content | `docs/agent-cards/social-agent.md` |
| Video Agent | Turns any asset or finished lesson into video-ready content | `docs/agent-cards/video-agent.md` |

**Topic profiles** shape HOW agents write — tone, audience, frame, templates:
- `docs/profiles/rust-school.md`
- `docs/profiles/solana.md`
- `docs/profiles/ai.md`

### How Sessions Are Coordinated

Agents are manually invoked and context-driven. No automatic API calls between agents. Coordination happens through:
1. **HANDOFF.md** — session state, what was done, what is next
2. **Supabase** — pipeline state, what status every source is at
3. **AGENTS.md** — who does what (this file)
4. **SOUL.md** — shared values and non-negotiables
5. **`docs/tasks/`** — active task files (mini-PRDs) for in-progress work; read the relevant task file before starting any named task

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
- Builds UI components, web features, and standalone apps (e.g. flashcards, intake forms)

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
| Orchestrate asset → output routing | Claude (Orchestrator) | Reads intent, matches profile + agent cards, routes |
| Write lesson pages from transcript | Education Agent (Claude) | Requires synthesis and judgment — see `docs/agent-cards/education-agent.md` |
| Write Apply Note from AI transcript | Education Agent (Claude) | Requires connecting learnings to project context |
| Write tweet, thread, or Instagram post | Social Agent (Claude or Hermes) | See `docs/agent-cards/social-agent.md` |
| Write YouTube script or illustration brief | Video Agent (Claude or Hermes) | See `docs/agent-cards/video-agent.md` |
| Build or update pipeline infrastructure | Claude | Requires reasoning and system context |
| Clean a raw transcript | Hermes or Claude | Hermes if straightforward; Claude if complex |
| Run `generate.mjs` or `watch.mjs` | Codex or Claude | Either — these are just commands |
| Update HANDOFF.md | Claude | Session state is Claude's responsibility |
| Update Supabase pipeline_status | Claude or Codex | Whoever finishes the task |
| Design new pipeline architecture | Claude | Reasoning required |
| Implement a specific code change from a spec | Codex | Execution, not design |

---

## Starter Prompts — Copy and Paste to Start Any Agent

These are the exact prompts to paste when opening a new agent session. They tell the agent its role, what to read, and what to do before starting. Do not skip this — agents don't auto-read anything unless you hand them a starting context.

---

### Claude (Claude Code)
Claude Code auto-reads `CLAUDE.md` at session start. No starter prompt needed — just open the project and give Claude a task. It reads `HANDOFF.md` and `AGENTS.md` automatically.

---

### Hermes — Starter Prompt

Paste this at the start of any Hermes session:

```
You are Hermes — the content writer and script writer for this project.

Before doing anything, read these files in order:
1. /Users/feems/Desktop/buddy tech/AGENTS.md — your full role and rules
2. /Users/feems/Desktop/buddy tech/SOUL.md — your values
3. /Users/feems/Desktop/buddy tech/content/queue/pending/ — list the files, then read each one

Your job this session:
- Read each pending task file in content/queue/pending/
- For each task, read ONLY the lesson pages listed in that task file (not the raw transcript)
- Build the content asset using the template listed in templates/
- Save output to the path in the task file
- Move the task file from content/queue/pending/ to content/queue/done/ when done

Rules:
- Lesson pages only — never raw transcripts. If lesson pages don't exist, stop and report back.
- 10th grade plain English — smart friend explaining, not academic.
- Do not improvise or fill from memory.

Tell me what you see in the queue before you start.
```

---

### Codex — Starter Prompt

Paste this at the start of any Codex session, followed by the specific task:

```
You are Codex — the code executor for this project.

Before doing anything, read these files in order:
1. /Users/feems/Desktop/buddy tech/HANDOFF.md — current state
2. /Users/feems/Desktop/buddy tech/AGENTS.md — your role and what belongs to you

Your job this session: [paste specific task here]

Rules:
- Execute the task as given — do not redesign or extend it
- Report exactly what you did when done
- Do not update HANDOFF.md — Claude handles session state
- Ask before committing unless explicitly told to commit

Tell me what you understand your task to be before you start.
```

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
- All pages go to `buddy-tech/lessons/solana/rust-for-solana/`
- Lessons are numbered (Lesson 1, 2, 3...)
- Content creation (YouTube scripts, posts) is valid as a separate Hermes task

**Synthesis rule:** The synthesis page is NOT a lesson recap — `03-lesson.md` already does that. Synthesis answers one question: where does this Rust concept appear in an agent that delivers a service and gets paid on-chain? Use `RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md`. Keep it short and concrete.

**Exercise rule:** Exercises must include a Rust practice component AND a practical connection — "how would you use this in a payable agent?" Not abstract drills only.

**Source format:** YouTube video (yt-dlp), or article
**Who cleans it:** Hermes (YouTube captions are usually clean enough)
**Pages built:** 5 (overview, synthesis, lesson, study guide, exercise)
**Track:** `study` default. Can be `content` if you want assets made from it.
**No Apply Notes** — this is a course, not project intelligence.

---

### Solana Ecosystem
**What it is:** Solana Foundation videos, program launches, protocol updates, tooling walkthroughs, and production examples from the Solana ecosystem. Sources like the Solana subscriptions program launch, a new Anchor feature, a program security audit walkthrough.

**What this means for agents:**
- Solana Ecosystem content has two roles — its own outputs AND as reference context for rust-for-solana synthesis pages
- When building a rust-for-solana synthesis page, check `docs/applied/` and `lessons/solana/` for Solana Ecosystem content relevant to that lesson's concept — the subscriptions program, for example, maps directly across all rust-for-solana lessons
- Can produce study pages, an Apply Note, or both — always ask first
- Apply Note is common: "Solana just shipped X — here's how it maps to what we're building"
- Study pages are valid when the content teaches a pattern worth structured learning

**Transcript folder:** `pipeline/transcripts/solana/`
**Output folders:** Apply Notes → `docs/applied/` · Study pages → `lessons/solana/`
**Source format:** YouTube, RTF, PDF, article
**Pages built:** Ask the user — Apply Note, study pages, or both

---

### Practitioner
**What it is:** Talks, conference sessions, podcasts, and articles about AI tools, agent systems, product strategy, system design, or any topic outside of Rust and Solana. Sources like Sandy Bhaumik's multi-agent orchestration talk, a tool tutorial, a product strategy article.

**What this means for agents:**
- Can produce study pages, an Apply Note, content assets, or any combination
- **Always ask the user what they want before building** — read the source first, then offer options
- Apply Note is common: "what from this can we use on the project?" → `docs/applied/YYYY-MM-DD-topic.md`
- Study pages are valid if the content is worth structured learning
- Content assets are valid if the talk would make a good YouTube script, lesson plan, or post

**Transcript folder:** `pipeline/transcripts/ai/` — this is where practitioner talks (agents, AI tools, system design, conferences) actually live. `pipeline/transcripts/practitioner/` exists but is not in use.
**Source format:** YouTube, RTF, PDF, article, podcast transcript
**Pages built:** Ask the user — any combination of outputs is possible

---

## Outputs — What Any Source Can Produce

Every source can produce any of these outputs. The source type and the user's decision determine which ones get built. Every output type has a template in `templates/`.

| Output | Template | Destination | Who builds it |
|---|---|---|---|
| Overview | `OVERVIEW-TEMPLATE.md` | `lessons/[course]/[lesson]/01-overview.md` | Lesson Dev agent |
| Lesson recap | `LESSON-RECAP-TEMPLATE.md` | `lessons/[course]/[lesson]/02-lesson-recap.md` | Lesson Dev agent |
| Study guide | `STUDY-GUIDE-TEMPLATE.md` or `RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` | `lessons/[course]/[lesson]/03-study-guide.md` | Lesson Dev agent |
| Homework | `HOMEWORK-TEMPLATE.md` | `homework/[session]/homework.md` | Lesson Dev agent |
| Synthesis (Rust School) | `pipeline/SYNTHESIS-TEMPLATE.md` | `lessons/rust-school/[session]/02-synthesis.md` | Lesson Dev agent |
| Synthesis (rust-for-solana) | `templates/RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md` | `lessons/solana/rust-for-solana/[lesson]/02-synthesis.md` | Lesson Dev agent |
| Synthesis (AI track) | `pipeline/SYNTHESIS-TEMPLATE.md` | `lessons/ai/[topic]/02-synthesis.md` | Lesson Dev agent |
| Exercise | `EXERCISE-TEMPLATE.md` | `lessons/[course]/[lesson]/05-exercise.md` (rust-for-solana + AI) · `lessons/[course]/[lesson]/06-exercise.md` (Rust School — homework is 05, exercise is 06) | Lesson Dev agent |
| Apply Note | `APPLY-TEMPLATE.md` | `docs/applied/YYYY-MM-DD-topic.md` | Any agent |
| YouTube script | `templates/youtube-script.md` | `content/scripts/youtube/` | Hermes |
| Instagram | `templates/instagram.md` | `content/scripts/instagram/` | Hermes |
| Article | `templates/article.md` | `content/articles/` | Hermes |
| Lesson plan | No template yet — ask user which sections | `content/lesson-plans/` | Hermes |

**When something new comes in:** read the source, check `templates/` for what exists, ask the user which outputs they want. Never assume.

---

## Quick Rules by Source Type

| Source | Default outputs | Ask about |
|---|---|---|
| Rust School class recording | Study pages (all 6) | Content assets for Hermes queue |
| rust-for-solana YouTube/article | Study pages (overview, synthesis, lesson, study guide, exercise) | Content assets for Hermes queue |
| Solana Ecosystem video/article | Apply Note | Study pages? Both? |
| Practitioner talk or article | Ask first | Study pages? Apply Note? Content assets? All three? |

---

## Asset Creation — Comms Flow

Every asset is built from lesson pages — not from the raw transcript. This is the chain every agent must follow.

### The Three Layers

```
Layer 1 — Source      Transcript (raw input)
                ↓
          Lesson Dev reads this. No other agent does.
                ↓
Layer 2 — Knowledge   Lesson pages (overview, synthesis, study guide, etc.)
                ↓
          Content queue task file bridges here → tells Hermes what to read
                ↓
Layer 3 — Assets      YouTube script, Instagram, article, lesson plan
```

No agent skips a layer. Hermes reads Layer 2. Lesson Dev reads Layer 1. Never cross them.

---

### What Each Page Type Is

| Page | What it is | Lives in |
|---|---|---|
| Overview | 1-page summary — what the lesson covers and why it matters | All courses |
| Lesson Recap | What actually happened in the class — live Rust School sessions only | Rust School |
| Synthesis | Key ideas extracted and connected to a bigger picture or the project | All courses |
| Study Guide | Deep dive — concepts, examples, key terms, practice questions | All courses |
| Exercise | Practice problems built from the lesson content | All courses |
| Homework | Assigned by the instructor in class — Rust School only | Rust School |
| Apply Note | What from this can we use on the project? Decisions + recommendations | AI/practitioner |

---

### Which Pages Each Asset Reads

Hermes reads the minimum pages needed — not the whole lesson folder.

| Asset | Pages to read | Why |
|---|---|---|
| YouTube script | Overview + Synthesis | Big picture + connected ideas — enough for an 8–12 min video |
| Instagram post | Overview only | Just the hook + 3 key points |
| Article | Overview + Synthesis + Study Guide | Full depth — needs the concepts and examples |
| Lesson plan | Study Guide + Exercise | The teachable structure — not the narrative |
| Apply Note | All lesson pages (or transcript if pages not yet built) | Decisions require full context |

---

### The Comms Mechanism — Content Queue Task File

The content queue task file is the bridge from Layer 2 to Layer 3. When lesson pages are done, a task file goes into `content/queue/pending/`. That file tells the next agent:

- **Which pages to read** — listed explicitly, not "read the whole folder"
- **What asset to produce** — asset type and output path
- **The brief** — tone, length, key points to cover, what to skip

Hermes reads the task file first, then reads only the pages listed. No transcript. No extra pages. No improvising.

**Task file format:** `content/queue/QUEUE-FORMAT.md`

### Who Creates Task Files

| Who | When |
|---|---|
| Claude | End of Lesson Dev — immediately after pages are committed |
| User | Anytime — drop a task file directly into `content/queue/pending/` |
| Codex | If instructed to queue an asset after scaffolding |

Hermes never creates its own task files — it processes them.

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
