# Content Pipeline Blueprint

> A reusable pattern for any project that takes a raw source (video, transcript, article) and turns it into structured knowledge and published content.
> Based on: Sandy Bhaumik's multi-agent orchestration talk + buddy-tech pipeline build (2026-06-03)

---

## The Universal Flow

Any content pipeline — whether it's for a course, a newsletter, a product team, or a creator — moves through the same stages:

```
RAW SOURCE
(video, transcript, recording, article, PDF)
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│  STAGE 1 — INGEST                                        │
│                                                          │
│  Agent:   Source Agent                                   │
│  Job:     Get the raw source. Clean it. Save it.        │
│  Input:   URL, file path, or paste                       │
│  Output:  Clean text file ready for processing          │
│  Tools:   yt-dlp (YouTube), textutil (RTF), manual      │
│  Status → source_ready                                   │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│  STAGE 2 — KNOWLEDGE                                     │
│                                                          │
│  Agent:   Lesson Dev / Knowledge Agent                   │
│  Job:     Turn the clean source into structured pages   │
│  Input:   Clean source + page templates                  │
│  Output:  Structured docs (overview, summary, study      │
│           guide, exercises, homework)                    │
│  Status → knowledge_complete                             │
└───────────┬─────────────────────────┬───────────────────┘
            │                         │
            ▼                         ▼
┌────────────────────────┐  ┌─────────────────────────────┐
│  STAGE 3A — CONTENT    │  │  STAGE 3B — APPLY           │
│                        │  │                             │
│  Agent: Asset Dev      │  │  Agent: Apply Agent         │
│  Job:   Turn knowledge │  │  Job:   Connect learnings   │
│         into assets    │  │         to YOUR project     │
│  Input: Stage 2 pages  │  │  Input: Stage 2 pages +     │
│  Output:               │  │         project docs        │
│  • YouTube script      │  │  Output: Apply Note —       │
│  • Instagram carousel  │  │  • what to use              │
│  • Article / blog      │  │  • what file it affects     │
│  • Email newsletter    │  │  • priority (now/later/skip)│
│  Status → content_done │  │  Status → apply_complete    │
└────────────────────────┘  └─────────────────────────────┘
            │                         │
            └───────────┬─────────────┘
                        ▼
┌─────────────────────────────────────────────────────────┐
│  STAGE 4 — REVIEW + DECISION                            │
│                                                          │
│  Human: you                                              │
│  • Study the knowledge pages                            │
│  • Review Apply Notes → decide what gets built next    │
│  • Publish or schedule content assets                   │
│  • Bring Q&A back into the pipeline as new sources     │
└─────────────────────────────────────────────────────────┘
```

---

## Agent Roles — What Each One Does

| Agent | One-line job | Input | Output | Triggered by |
|---|---|---|---|---|
| **Source Agent** | Get and clean the raw source | URL or file | Clean text file | Human drops file |
| **Knowledge Agent** | Turn source into structured pages | Clean text + templates | Study pages (MD files) | Source Agent completes |
| **Asset Dev Agent** | Turn pages into publishable content | Study pages | Scripts, posts, articles | Knowledge Agent completes |
| **Apply Agent** | Extract project-specific recommendations | Study pages + project docs | Apply Note | Knowledge Agent completes (AI track only) |
| **Orchestrator** | Coordinates all agents, manages state, handles failure | Supabase status | Status updates, agent triggers | Always running |

**Key rule from production:** Agents are dumb. They take input, do work, return output. The orchestrator is smart — it decides what runs when, handles failures, and maintains the audit trail.

---

## The Coordination Layer

```
┌──────────────────────────────────────────────────────────────┐
│                        ORCHESTRATOR                           │
│                       (watch.mjs)                            │
│                                                              │
│  Polls state store every 30s                                 │
│  Reads: what status is each source at?                       │
│  Decides: which agent should run next?                       │
│  Fires: the next agent with the right inputs                 │
│  Guards: circuit breaker — stops retrying after 3 failures   │
│  Verifies: pre-flight check before handing off               │
└──────────────────────────┬───────────────────────────────────┘
                           │
         ┌─────────────────┼────────────────────┐
         ▼                 ▼                    ▼
  ┌────────────┐    ┌────────────┐      ┌────────────┐
  │ Knowledge  │    │ Asset Dev  │      │   Apply    │
  │   Agent   │    │   Agent    │      │   Agent    │
  │           │    │            │      │            │
  │ execute() │    │ execute()  │      │ execute()  │
  │compensate()│   │compensate()│      │compensate()|
  └─────┬─────┘    └─────┬──────┘      └─────┬──────┘
        │                │                   │
        └────────────────┴───────────────────┘
                         │ all write to
              ┌──────────▼──────────┐
              │     STATE STORE      │
              │    (Supabase)        │
              │                     │
              │  source_id          │
              │  pipeline_status    │
              │  track              │
              │  output_path        │
              │  (append-only)      │
              └─────────────────────┘
```

---

## State Flow

Every source has one status at a time. The orchestrator watches for status changes and fires the right agent.

```
pending
  └→ source_ready          ← Source Agent completes (transcript cleaned)
       └→ knowledge_complete ← Knowledge Agent completes (pages built + pushed)
            ├→ content_done     ← Asset Dev completes (scripts/posts/articles created)
            └→ apply_complete   ← Apply Agent completes (Apply Note written)
```

**Track field** controls which agents run:
- `study` — Knowledge Agent only
- `content` — Knowledge Agent → Asset Dev
- `apply` — Knowledge Agent → Apply Agent (AI/insight sources)
- `all` — all three agents run

---

## What Protects the Pipeline

### Circuit Breaker
Every agent call is wrapped. If Asset Dev fails 3 times on the same source, the orchestrator stops retrying, marks it `failed`, and moves on. One broken source doesn't stall the whole pipeline.

```
Agent call
  → succeeds → reset failure count → continue
  → fails    → increment count
               count < MAX: reset status, retry next poll
               count ≥ MAX: mark failed, skip forever
```

### Pre-flight Check
Before handing off to Asset Dev, the orchestrator checks that the Knowledge Agent actually produced output on disk. No files = no handoff. Prevents Asset Dev from running on an empty folder.

### Compensation
Every agent should be able to undo its work. If Asset Dev creates partial files and then fails, the status resets to `knowledge_complete` so it can be retried cleanly.

---

## How to Adapt This to Any Project

The stages and roles above are universal. What changes per project is:

| What to change | How |
|---|---|
| Source type | Add new Source Agent logic — YouTube, PDF, web scrape, uploaded file |
| Knowledge output | Change the page templates and the Knowledge Agent's output map |
| Content assets | Add or remove asset types in Asset Dev (newsletter, podcast script, etc.) |
| Apply logic | Change what project docs the Apply Agent reads to generate recommendations |
| Status values | Rename to match your project language |
| State store | Supabase, Postgres, SQLite, or even a JSON file for simple projects |
| Orchestrator interval | Change `POLL_MS` — 30s for active pipelines, longer for batch |

**The three files to copy:**
1. `pipeline/generate.mjs` — Knowledge Agent entry point
2. `pipeline/watch.mjs` — Orchestrator / coordination layer
3. `supabase/migrations/` — State store schema

---

## Choosing Choreography vs Orchestration

This pipeline uses **orchestration** — one orchestrator (watch.mjs) calls agents directly and manages all state. This is the right choice when you need an audit trail and the ability to debug exactly what ran, in what order, with what data.

Use **choreography** (event bus, no central coordinator) only if:
- Agents are truly independent and need to operate autonomously
- You have strong observability so you can trace events when something breaks
- You are adding new agents frequently and don't want to update a central coordinator

Sandy's rule: *"If you can't trace events through your system, choreography will destroy you."*

For most content pipelines at the stage buddy-tech is at: **use orchestration**.

---

## What Gets Built Next (buddy-tech backlog)

From the Apply Note (`docs/applied/2026-06-03-multi-agent-orchestration.md`):

| Priority | What | Why |
|---|---|---|
| High | Circuit breakers in watch.mjs ✅ | Prevents infinite retry on broken sources |
| High | Pre-flight check in watch.mjs ✅ | Ensures pages exist before Asset Dev fires |
| Medium | `pipeline_events` table — append-only status log | Full audit trail, no more PATCH in place |
| Medium | Compensation — clean up partial Asset Dev output on failure | No stuck partial files |
| Low | Per-agent logging — source ID, timestamp, result | Observability |
