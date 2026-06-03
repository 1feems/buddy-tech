# Supabase — Database Reference

> Project URL: https://sjpocroqycxdcwunuxch.supabase.co
> Schema lives in: `supabase/migrations/`
> To push schema changes: `npx supabase db push` (must be linked first)

---

## Tables

### `sources`

Tracks every transcript or source that enters the pipeline.

| Column | Type | Purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `url` | TEXT | Source URL (YouTube, article, Google Drive link) |
| `title` | TEXT | Human-readable title |
| `type` | TEXT | `YouTube Video` \| `Article` \| `PDF` \| `X Post` |
| `course` | TEXT | `rust-school` \| `rust-for-solana` \| `ai` |
| `lesson` | TEXT | e.g. `lesson-5` or `session-7` |
| `track` | TEXT | `study` \| `content` \| `apply` \| `all` |
| `pipeline_status` | TEXT | See Pipeline Status below |
| `output_path` | TEXT | Path to generated lesson folder once lesson_dev_complete |
| `what_is_it` | TEXT | Short description of the source |
| `content_tags` | TEXT[] | e.g. `["Lesson Plan", "Explainer"]` |
| `notes` | TEXT | Any notes about the source |
| `transcript` | TEXT | Raw transcript text |
| `transcript_status` | TEXT | `Not Pulled` \| `Pulled` \| `Failed` |
| `added_at` | TIMESTAMPTZ | When the source was added |

### `content`

Stores generated content output (lesson pages, scripts, articles).

| Column | Type | Purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `source_id` | UUID | References `sources.id` |
| `content_type` | TEXT | `lesson` \| `youtube-script` \| `instagram` \| `article` \| `apply-note` |
| `course` | TEXT | Same values as sources.course |
| `lesson` | TEXT | Lesson or session identifier |
| `body` | TEXT | The generated text content |
| `created_at` | TIMESTAMPTZ | When it was generated |

---

## Pipeline Status Values

This is how agents know what stage a source is at and what work is queued.

| Status | Meaning | Who sets it |
|---|---|---|
| `pending` | Source added, no transcript yet | Intake form or manual |
| `transcript_ready` | Transcript pulled/pasted and cleaned | Lesson Dev agent |
| `lesson_dev_complete` | Lesson pages built and pushed | Lesson Dev agent |
| `asset_dev_complete` | Content track output generated | Asset Dev agent |
| `apply_complete` | Apply Note written (AI track only) | Apply agent |

---

## How Agents Use This

**Lesson Dev** — checks for sources where `pipeline_status = 'transcript_ready'` and `track IN ('study', 'all')`. Builds lesson pages, then updates status to `lesson_dev_complete`.

**Asset Dev** — checks for sources where `pipeline_status = 'lesson_dev_complete'` and `track IN ('content', 'all')`. Generates content assets, then updates status to `asset_dev_complete`.

**Apply Agent** — checks for sources where `pipeline_status = 'lesson_dev_complete'` and `course = 'ai'` and `track IN ('apply', 'all')`. Writes Apply Note, then updates status to `apply_complete`.

---

## Migrations

| File | What it does |
|---|---|
| `20260519000000_init.sql` | Creates `sources` and `content` tables |
| `20260603000000_pipeline_status.sql` | Adds `pipeline_status`, `track`, `output_path` to sources |

---

## Setup (one-time per machine)

```bash
export SUPABASE_ACCESS_TOKEN="your-token" && npx supabase link --project-ref sjpocroqycxdcwunuxch
npx supabase db push
```
