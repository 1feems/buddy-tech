# Buddy Tech — Product Requirements Document

> Last updated: 2026-06-03. Source of truth for what this product is, what's built, what's next, and why.

---

## What This Is

Buddy Tech is two things at once:

1. **A personal learning tool** — for a non-technical founder learning Rust and Solana. Transcripts go in, study-ready lesson pages come out, and the learner studies on GitHub.

2. **An agent pipeline proof of concept** — the pipeline that turns transcripts into lesson content is the real product being built. Rust School is the client. The courses are the proof of concept. As the pipeline improves, it becomes something that can serve other learners and other subjects.

These two purposes reinforce each other. Every session that builds lesson content also validates and stress-tests the pipeline.

---

## The Three Learning Tracks

All content enters through one of three tracks. Each track has its own source type, template set, and output destination.

| Track | Source | Output repo | Page set |
|---|---|---|---|
| **Rust School** | Class recordings (Sanjay, Google Drive) | `rust-journey` (public) | Overview, Lesson Recap, Study Guide, Homework (4 pages) |
| **rust-for-solana** | YouTube videos (Trevor Sullivan, Let's Get Rusty) | `buddy-tech` (private) | Overview, Synthesis, Lesson, Study Guide, Exercise (5 pages) |
| **AI** | YouTube, articles, tools, transcripts | `buddy-tech` (private) | Overview, Synthesis, Lesson, Study Guide, Exercise (5 pages) |

All three tracks use the same pipeline logic. The difference is templates and destination.

**Hard rule across all tracks: no content without a transcript.** Claude does not generate lesson pages from memory.

---

## The Three Output Tracks

Every transcript that comes in can produce output for one or more of these tracks:

### 1. Study Track
Lesson pages pushed to GitHub for the learner to study. This is the primary track and always runs first.

### 2. Content Track
Completed lesson pages turned into publishable assets — YouTube scripts, Instagram posts, long-form articles. Templates exist. This track runs after the study track is complete for a lesson.

### 3. Apply Track *(not yet built)*
This is the new track. When a transcript contains knowledge that can improve how this project or another project is built — agent coordination patterns, pipeline design, prompting techniques — the Apply track extracts that and produces actionable recommendations.

**How it works (target behavior):**
1. Transcript comes in on the AI track
2. Study track runs as normal — lesson pages built and pushed
3. Apply track also runs — Claude reads the lesson + the current project architecture and asks: "what from this can we actually use here?"
4. Output: a short recommendations doc saved to `docs/applied/YYYY-MM-DD-topic.md`
5. Owner reviews it and decides what gets folded into CLAUDE.md, PIPELINE.md, or the architecture

This closes the loop between learning about agents and actually building better agents.

---

## Multi-Agent Vision

The pipeline is designed to eventually run with multiple specialized agents, not just Claude doing everything. The natural split:

| Agent | Responsibility |
|---|---|
| **Lesson Dev** | Reads transcript → builds lesson pages → pushes to output repo. Runs on all three learning tracks. |
| **Asset Dev** | Takes completed lesson pages → generates YouTube scripts, Instagram posts, articles. Runs on the content track. |
| **Apply Agent** *(future)* | Reads AI lesson content + current project architecture → produces build recommendations. Runs on the apply track. |

These three agents are genuinely independent. Lesson Dev doesn't need to know about Asset Dev. Asset Dev doesn't touch transcripts. Apply Agent only runs on AI-track content.

**What makes this work:** a shared source of truth (Supabase) that all agents can read and write. Without it, agents can't coordinate — they don't know what's been done, what's queued, or what's ready to hand off.

---

## Current State — What's Built and Working

### Repos
- `1feems/buddy-tech` — private. Templates, pipeline, transcripts, rust-for-solana lessons.
- `1feems/rust-journey` — public learning portfolio. Rust School content lives here.

### Rust School (→ rust-journey)
Sessions 1–6 complete. 4 pages per session: overview, lesson-recap, study-guide, homework. Session 7 transcript is next.

### rust-for-solana (→ buddy-tech)
Lessons 1–4 complete. Lesson 5 (Ownership Basics) is next — user will bring a transcript.

### AI Track (→ buddy-tech)
Templates exist. No lessons built yet. Track is ready to receive its first transcript.

### Pipeline tooling
- `pipeline/PIPELINE.md` — full pipeline documented
- `pipeline/pull-transcript.mjs` — pulls YouTube captions via yt-dlp
- `pipeline/generate.mjs` — file router (reads transcript + template, writes output). Does not call an AI model — Claude does the writing.
- Templates — full set exists for all three tracks

### Content track
Templates exist (YouTube script, Instagram, article). Not yet wired into a repeatable workflow. Asset Dev agent not built.

---

## What's Not Built Yet

| Gap | Impact | Prerequisite for |
|---|---|---|
| **Supabase not set up** | No shared state. Agents can't coordinate. Pipeline status invisible. | Multi-agent handoff, Apply track, Content track automation |
| **Apply track** | AI learnings don't feed back into project decisions | Build intelligence loop |
| **Asset Dev agent** | Content track is manual — no repeatable workflow for turning lessons into assets | Publishing pipeline |
| **generate.mjs doesn't call an AI** | File routing only. Claude does all writing manually. | True pipeline automation |
| **ARCHITECTURE.md out of date** | References scoping-buddy (removed) and Mintlify paths (dropped Session 14). Misleads agents. | Accurate project state for any agent reading it |
| **No agent handoff protocol** | Currently the user manually tells Claude when a transcript is ready. No queue, no trigger. | Multi-agent coordination |

---

## What "Done" Looks Like

### Done for the learning tool
- All Rust School sessions built as they come in (Session 7+)
- rust-for-solana Lessons 5–8 built (Ownership, Borrowing, Structs, Enums)
- AI track has at least one lesson built and the apply track has produced at least one recommendations doc

### Done for the pipeline
- Supabase set up — sources table tracking all transcripts and their pipeline status
- Apply track built — AI transcripts produce both lesson pages and a recommendations doc
- ARCHITECTURE.md updated to reflect current repo structure
- generate.mjs updated to route to correct output paths (rust-journey for Rust School, buddy-tech for others)

### Done for multi-agent
- Shared state exists (Supabase) — any agent can check what's done and what's queued
- Lesson Dev and Asset Dev agents defined with clear handoff point (lesson pages complete = asset agent can start)
- Apply Agent running on AI-track content

---

## Build Order

1. **Fix ARCHITECTURE.md** — update to reflect actual current state (no Mintlify, no scoping-buddy, rust-journey exists)
2. **Supabase setup** — foundation everything else sits on
3. **Apply track** — first real value from the AI learning track beyond study pages
4. **Asset Dev workflow** — repeatable content publishing from completed lessons
5. **Agent handoff protocol** — trigger-based rather than manual coordination

---

## Writing Standard (all tracks)

- **Reading level:** 10th grade — plain English, define every term before using it
- **Tone:** smart friend explaining over coffee, never academic
- **Source:** transcript is primary. Q&A supplements but never replaces it.
- **Hard rule:** no transcript = no lesson pages

---

## Key Files

| File | Purpose |
|---|---|
| `HANDOFF.md` | Session state + next steps — read first every session |
| `CLAUDE.md` | Agent instructions — read at session start |
| `pipeline/PIPELINE.md` | How content moves through the system |
| `ARCHITECTURE.md` | Repo structure (currently out of date — see gap above) |
| `docs/DOC-INVENTORY.md` | Index of all project docs and when to use them |
| `templates/EDUCATION-TEMPLATE-GUIDE.md` | Which template to use and when |
