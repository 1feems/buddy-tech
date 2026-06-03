# Agent Coordination — Blueprint

> How the three-agent pipeline works, what each agent does, and how to reuse this pattern on other projects.
> Last updated: 2026-06-03
> Apply Note: `docs/applied/2026-06-03-multi-agent-orchestration.md`

---

## Agent Roles — Any Project

Every multi-agent system has the same core roles regardless of what it does. This is the general pattern:

```
┌─────────────────────────────────────────────────────────────────┐
│                        ORCHESTRATOR                              │
│  The brain. Calls agents in order. Manages state. Handles       │
│  retries and rollback. Knows the entire execution graph.         │
│  Agents never call each other — everything goes through here.   │
└───────────────────────────┬─────────────────────────────────────┘
                            │ calls directly
            ┌───────────────┼────────────────┐
            ▼               ▼                ▼
   ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
   │   AGENT A    │ │   AGENT B    │ │   AGENT C    │
   │              │ │              │ │              │
   │ One job only │ │ One job only │ │ One job only │
   │ Takes input  │ │ Takes input  │ │ Takes input  │
   │ Does work    │ │ Does work    │ │ Does work    │
   │ Returns out  │ │ Returns out  │ │ Returns out  │
   │              │ │              │ │              │
   │ execute()    │ │ execute()    │ │ execute()    │
   │ compensate() │ │ compensate() │ │ compensate() │
   └──────┬───────┘ └──────┬───────┘ └──────┬───────┘
          │                │                │
          └────────────────┴────────────────┘
                           │ all write to
              ┌────────────▼─────────────┐
              │       STATE STORE         │
              │  Append-only. Versioned.  │
              │  Each agent adds a new    │
              │  row — never updates old  │
              │  ones. Full audit trail.  │
              └───────────────────────────┘
```

**Key rules from production (Sandy Bhaumik, Databricks):**
- Agents are dumb — they take input, do work, return output. The orchestrator is smart.
- Every agent needs two methods: `execute` (do the work) and `compensate` (undo it if something fails downstream)
- State is append-only — write a new row per state change, never update in place
- Every agent call gets a circuit breaker — fail fast instead of cascading failures
- Going from 1 agent to 5 is not 5x harder. It is 25x harder. Plan for it.

---

## Choreography vs Orchestration

Two ways to coordinate agents. Most projects need one or the other. Choose before you build.

```
CHOREOGRAPHY                          ORCHESTRATION
─────────────────────────────         ─────────────────────────────
Agents talk through events            One coordinator runs the show
No central coordinator                Agents never talk to each other
Each agent is autonomous              Coordinator manages all state
Easy to add new agents                Easy to debug and audit
Hard to debug when broken             Easy to roll back on failure

Use when:                             Use when:
• Workflow is naturally event-driven  • You need an audit trail
• Agents operate independently        • Failures need clean rollback
• You add agents frequently           • Workflow has complex dependencies
• You have strong observability       • You need one dashboard for state

WARNING: Without observability,       This is what buddy-tech uses.
choreography will destroy you.        Correct choice for this stage.
```

**Decision rule:** If you need to know exactly which agent ran which step with what data — use orchestration. If you can't trace events through the system, choreography will make debugging impossible.

---

## The Pattern

Three agents share one job: take a raw source (transcript, article, video) and turn it into finished content. Each agent does one stage and hands off to the next. They coordinate through a shared database — no agent talks to another directly.

```
                    SOURCE DROPS
                         │
                         ▼
              ┌──────────────────────┐
              │     LESSON DEV       │
              │                      │
              │  In:  transcript     │
              │  Out: lesson pages   │
              │  DB:  transcript_ready│
              │       → lesson_dev_  │
              │         complete     │
              └──────────┬───────────┘
                         │
              Supabase: lesson_dev_complete
                         │
              ┌──────────┴───────────┐
              │                      │
              ▼                      ▼
   ┌─────────────────┐    ┌──────────────────────┐
   │   ASSET DEV     │    │    APPLY AGENT        │
   │                 │    │   (AI track only)     │
   │  In:  pages     │    │                       │
   │  Out: scripts   │    │  In:  pages + project │
   │       posts     │    │  Out: Apply Note       │
   │       articles  │    │  DB:  apply_complete  │
   │  DB:  asset_dev_│    └──────────────────────┘
   │       complete  │
   └─────────────────┘
```

---

## The Three Agents

### Agent 1 — Lesson Dev

**What it does:** Takes a raw transcript and turns it into lesson pages.

**Triggered by:** A new transcript being dropped into the pipeline.

**What it reads:**
- Raw transcript file
- Template files (one per page type)
- Existing lesson structure (to avoid duplicates)

**What it writes:**
- Lesson page stubs (filled with template + LLM instructions)
- Supabase: `pipeline_status = transcript_ready` on start
- Supabase: `pipeline_status = lesson_dev_complete` when pages are filled and pushed

**Commands:**
```bash
# Step 1 — scaffold stubs
node pipeline/generate.mjs --template lesson-dev --course rust-school --session 9 --transcript <path> --title "Title"

# Step 2 — fill in pages (Claude reads templates and writes content)

# Step 3 — mark complete
node pipeline/generate.mjs --status lesson_dev_complete --course rust-school --session 9
```

**Rust School output (6 pages, two repos):**
```
rust-journey/rust-school/lessons/session-N/01-overview.md
rust-journey/rust-school/lessons/session-N/02-lesson-recap.md
rust-journey/rust-school/lessons/session-N/03-study-guide.md
rust-journey/rust-school/homework/session-N/homework.md
buddy-tech/lessons/rust-school/session-N/02-synthesis.md
buddy-tech/lessons/rust-school/session-N/06-exercise.md
```

---

### Agent 2 — Asset Dev

**What it does:** Takes completed lesson pages and generates content assets for publishing.

**Triggered by:** `watch.mjs` detecting `lesson_dev_complete` in Supabase (for sources with `track = content` or `all`).

**What it reads:**
- Completed lesson pages
- Asset templates (youtube-script, instagram, article)

**What it writes:**
- `content/scripts/youtube/` — YouTube script stub
- `content/scripts/instagram/` — Instagram carousel stub
- `content/articles/` — article stub
- Supabase: `pipeline_status = asset_dev_complete`

**Command:**
```bash
# Runs automatically via watch.mjs, or manually:
node pipeline/generate.mjs --template youtube-script --course rust-school --session 9 --title "Title"
```

**Note:** The stubs are structured outlines with placeholder sections. A human or AI fills in the actual content from the lesson pages.

---

### Agent 3 — Apply Agent

**What it does:** Reads AI track lessons and writes recommendations for how those ideas apply to the current project build.

**Triggered by:** `lesson_dev_complete` in Supabase for `course = ai`.

**What it reads:**
- Completed lesson pages
- `ARCHITECTURE.md` — current project structure
- `docs/superpowers/specs/` — PRD and design decisions

**What it writes:**
- `docs/applied/YYYY-MM-DD-topic.md` — Apply Note (using `templates/APPLY-TEMPLATE.md`)
- Supabase: `pipeline_status = apply_complete`

**Not yet automated** — runs manually when an AI lesson is complete.

---

## Supabase Status Flow

Every source moving through the pipeline has one of these statuses in the `sources` table:

```
pending
  └→ transcript_ready      (Lesson Dev starts — transcript exists)
       └→ lesson_dev_complete  (pages built and pushed)
            ├→ asset_dev_in_progress  (watch.mjs picked it up)
            │    └→ asset_dev_complete    (YouTube/Instagram/article stubs created)
            └→ apply_complete          (Apply Note written — AI track only)
```

**Track values** determine which agents run:
- `study` — Lesson Dev only
- `content` — Lesson Dev + Asset Dev
- `apply` — Lesson Dev + Apply Agent
- `all` — all three agents run

---

## The Watcher

`pipeline/watch.mjs` is the coordination layer. It runs in the background and connects Lesson Dev to Asset Dev automatically.

```bash
# Start it once at the beginning of a work session
export SUPABASE_URL="https://sjpocroqycxdcwunuxch.supabase.co"
export SUPABASE_SERVICE_KEY="your-key"
node pipeline/watch.mjs &
```

Every 30 seconds it checks Supabase for `lesson_dev_complete` rows with `track IN (content, all)`. When it finds one, it runs Asset Dev and updates the status. You don't have to do anything — it fires automatically.

---

## Reusing This Pattern on Other Projects

This is a general-purpose content pipeline pattern. The three agents and the status flow work for any project where you want to take a raw source and produce multiple types of output. To adapt it:

| What to change | How |
|---|---|
| Source type | Update `lessonDevPages()` in `generate.mjs` — define what pages to scaffold |
| Output pages | Add new template files and map them to course/lesson type |
| Asset types | Update `runAssetDev()` in `watch.mjs` — add or remove asset templates |
| Status values | Edit the `pipeline_status` column values in your Supabase schema |
| Poll interval | Change `POLL_MS` in `watch.mjs` |
| Apply logic | Build out the Apply Agent using `templates/APPLY-TEMPLATE.md` as the base |

**The three files to copy:**
1. `pipeline/generate.mjs` — Lesson Dev entry point
2. `pipeline/watch.mjs` — coordination watcher
3. `supabase/migrations/` — DB schema with pipeline_status

The Supabase table (`sources`) is generic enough to work for any content type. Only the page maps and templates change per project.

---

## What Each Agent Needs to Start

| Agent | Hard requirements |
|---|---|
| Lesson Dev | Cleaned transcript file + template files |
| Asset Dev | `lesson_dev_complete` in Supabase + lesson pages committed |
| Apply Agent | `lesson_dev_complete` in Supabase + ARCHITECTURE.md + PRD |
| Watcher | `SUPABASE_URL` + `SUPABASE_SERVICE_KEY` env vars |

---

## Key Files

| File | Purpose |
|---|---|
| `pipeline/generate.mjs` | Lesson Dev entry point — scaffold + Supabase write |
| `pipeline/watch.mjs` | Pipeline watcher — polls and triggers Asset Dev |
| `pipeline/AGENT-HANDOFF.md` | Detailed handoff protocol — what each agent needs |
| `pipeline/ASSET-DEV.md` | Asset Dev workflow and writing standards |
| `docs/SUPABASE.md` | DB reference — tables, columns, status values |
| `templates/APPLY-TEMPLATE.md` | Apply Note template for the Apply Agent |
