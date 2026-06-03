# Agent Handoff Protocol

> How agents know when to start, what's ready, and what's been done — without the user having to manually coordinate.

---

## The Problem This Solves

Without a handoff protocol, the user has to manually tell each agent what to do and when. As more agents are added, this doesn't scale. This protocol lets agents check shared state (Supabase) and act on what's ready.

---

## The Three Agents

| Agent | Triggers on | Produces | Updates status to |
|---|---|---|---|
| **Lesson Dev** | `pipeline_status = 'transcript_ready'` | Lesson pages in output repo | `lesson_dev_complete` |
| **Asset Dev** | `pipeline_status = 'lesson_dev_complete'` + `track IN ('content', 'all')` | YouTube script, Instagram, article | `asset_dev_complete` |
| **Apply Agent** | `pipeline_status = 'lesson_dev_complete'` + `course = 'ai'` + `track IN ('apply', 'all')` | Apply Note in `docs/applied/` | `apply_complete` |

---

## Handoff Points

### Lesson Dev → Asset Dev

Lesson Dev is done when:
- All lesson pages are committed and pushed to the output repo
- `pipeline_status` updated to `lesson_dev_complete` in sources table
- `output_path` field populated with the lesson folder path

Asset Dev can start when it sees `lesson_dev_complete` and `track` includes content.

### Lesson Dev → Apply Agent

Same trigger as above — Apply Agent checks independently. Both Asset Dev and Apply Agent can run after Lesson Dev finishes. They don't depend on each other.

---

## How an Agent Checks State (current — manual)

Until a task queue or scheduler is built, agents check state by reading Supabase at session start:

1. Read `sources` table — filter by `pipeline_status`
2. Pick up any source that's ready for the next stage
3. Do the work
4. Update `pipeline_status` in Supabase when done

Claude does this manually when told "check what's ready." Future: automated trigger when status changes.

---

## Status Flow

```
[User adds source]
        ↓
    pending
        ↓
[Transcript dropped + cleaned]
        ↓
  transcript_ready  ← Lesson Dev picks up here
        ↓
[Lesson pages built + pushed]
        ↓
 lesson_dev_complete ← Asset Dev + Apply Agent pick up here
        ↓
[Asset Dev done]          [Apply Note written]
        ↓                          ↓
asset_dev_complete        apply_complete
```

---

## What Each Agent Needs to Start

**Lesson Dev needs:**
- Transcript file in `pipeline/transcripts/[course]/cleaned/`
- Source row in Supabase with `pipeline_status = 'transcript_ready'`
- Course and session/lesson number confirmed

**Asset Dev needs:**
- Lesson pages complete in output repo (check `output_path` in sources table)
- Source row with `pipeline_status = 'lesson_dev_complete'`
- Format requested (YouTube script, Instagram, article)

**Apply Agent needs:**
- Lesson pages complete (same as Asset Dev)
- Course must be `ai`
- Reads `ARCHITECTURE.md` + PRD before writing recommendations

---

## Future: Automated Triggers

Currently handoff is manual — user tells Claude what's ready. The next step is a webhook or cron that fires when `pipeline_status` changes, automatically notifying the next agent. This requires a serverless function or n8n/Make workflow — not yet built.
