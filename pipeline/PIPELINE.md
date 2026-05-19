# Buddy Tech — Pipeline

> How content moves from a raw URL to a study-ready lesson page.

**Rule: no content without a transcript. No lesson without the previous lesson approved.**

---

## Two Courses, One Pipeline

Both courses use the exact same flow. The only difference is how the transcript arrives.

| | Rust School | Learning Rust for Solana |
|---|---|---|
| **Video source** | Google Drive (class recordings) | YouTube |
| **How transcript arrives** | You paste it manually into `pipeline/transcripts/rust-school/` | `pull-transcript.mjs` pulls it automatically |
| **Content output** | Lesson page + synthesis doc | Lesson page + synthesis doc |
| **Notion section** | 🏫 Rust School | 🦀 Learning Rust for Solana |

Everything else — synthesis, lesson writing, Notion organization — is identical.

---

## The 5 Stages

```
INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED
```

---

### Stage 1 — INTAKE

**Who:** You (the learner)
**Where:** `http://127.0.0.1:4322` (run `node weblayout/server.mjs` first)

Drop a URL into the intake form. The form:
1. Auto-fills title, type (YouTube/Article/PDF), and a one-line description via oEmbed
2. Shows a review step so you can confirm or edit before submitting
3. POSTs to Supabase `sources` table with `transcript_status: "Not Pulled"`

**Output:** One row in the `sources` table.

---

### Stage 2 — STORED

**Who:** Supabase (automatic on form submit)
**Where:** `https://sjpocroqycxdcwunuxch.supabase.co`

The `sources` table holds everything about a source:

| Field | What it is |
|---|---|
| `url` | The original link |
| `title` | Video/article title |
| `type` | YouTube Video · Article · PDF · X Post |
| `course` | Rust + Solana · AI Tooling |
| `lesson` | Lesson 1–16 · General |
| `what_is_it` | One-line description |
| `transcript_status` | Not Pulled · Pulled · Failed |
| `transcript` | Empty until Stage 3 fills it |

Sources stay here until processed. Nothing is ever deleted — `transcript_status` is how you know where each source is in the pipeline.

---

### Stage 3 — PROCESSED

**Who:** Hermes (or you manually using `pull-transcript.mjs`)
**Where:** `pipeline/`

Hermes queries Supabase for rows where `transcript_status = "Not Pulled"`, pulls the transcript, and writes it back:
- `sources.transcript` ← raw transcript text
- `sources.transcript_status` ← `"Pulled"` (or `"Failed"` if captions aren't available)
- `content` table ← generated summary, script, or lesson notes (one row per content type)

**How transcripts arrive — two paths, same destination:**

| Course | How |
|---|---|
| **Learning Rust for Solana** (YouTube) | `node pipeline/pull-transcript.mjs <youtube-url>` → writes to `pipeline/transcripts/<video-id>.txt` |
| **Rust School** (Google Drive recordings) | You paste the transcript manually into `pipeline/transcripts/rust-school/session-N-transcript.txt` |

`pull-transcript.mjs` requires `yt-dlp`: `brew install yt-dlp`

**After a transcript lands** — write a synthesis doc using the template:
```
pipeline/synthesis/SYNTHESIS-TEMPLATE.md → copy → pipeline/synthesis/<source-name>.md
```

---

### Stage 4 — ORGANIZED

**Who:** Claude (Claude Code)
**Where:** Notion

Claude reads the `content` table (or local transcript + synthesis doc) and writes lesson pages to Notion using the templates in `templates/`.

**Templates used:**
- `templates/LESSON-PLAN-TEMPLATE.md` → Class page in Notion
- `templates/LESSON-SUMMARY-TEMPLATE.md` → Source page in Notion
- `templates/LESSON-TEMPLATE.md` → Full lesson page in Notion

**Output:** Notion pages under 🦀 Learning Rust for Solana or 🏫 Rust School — ready to study.

**Lesson page structure (per session/lesson):**
```
Session N
├── Source — Session N     (what is this video/class?)
├── Class — Session N      (lesson plan + key concepts)
└── Learning Notes — N     (what you actually need to remember)
```

---

### Stage 5 — STUDIED

**Who:** You (the learner)
**Where:** Notion

Open the lesson page. Work through it:
1. Read the Class page (concepts + examples)
2. Do the exercise
3. Check all 3 Outcome Checks

When all 3 checks pass → lesson is done → move to the next one.

**Gate:** Lesson N must be validated before Lesson N+1 is written.

---

## Current Pipeline State

| Course | Stage | Status |
|---|---|---|
| Rust School — Session 1 | Stage 4 complete | Notion pages built. Awaiting Stage 5 (you read it). |
| Rust School — Sessions 2–4 | Stage 2 | Sources in Notion. Transcripts not pulled yet. |
| Learning Rust for Solana — Lessons 1–17 | Stage 1 | YouTube links not submitted yet. |

---

## Blockers

1. **Supabase tables not built** — intake form submits to Supabase but tables don't exist yet. Run:
   ```bash
   npx supabase login
   npx supabase link --project-ref sjpocroqycxdcwunuxch
   npx supabase db push
   ```
2. **Rust School Sessions 2–4 transcripts** — need you to get the Google Drive recordings and paste transcripts into `pipeline/transcripts/rust-school/`.
3. **YouTube links for Lessons 1–17** — not submitted yet. Go to `http://127.0.0.1:4322` once server is running.
