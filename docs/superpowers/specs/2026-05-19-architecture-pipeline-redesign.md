# Architecture & Pipeline Redesign
_2026-05-19_

## What This Is

A redesign of the Buddy Tech repo structure and content pipeline. Replaces Notion as the study layer with Mintlify (reads from `docs/` in GitHub). Makes the pipeline course-agnostic and multi-output. Adds a `content/` folder for non-lesson generated outputs (scripts, articles).

---

## Three User Journeys

The same repo and data layer serve three distinct modes:

| Journey | What you're doing | Primary tool |
|---|---|---|
| **Content Curator** | Dropping in links you want to learn from | Intake form (weblayout, port 4322) |
| **Learner** | Studying lessons, doing exercises | Mintlify site (reads docs/) |
| **Agent Creator** | Generating scripts, articles, Instagram from transcripts | generate.mjs + templates |

---

## Repo Structure (target)

```
buddy-tech/
│
├── docs/                          ← Mintlify reads this
│   ├── mint.json                  ← Mintlify nav + config
│   ├── courses/
│   │   ├── rust-solana/           ← Lessons 1–17 as .mdx
│   │   ├── rust-school/           ← Sessions 1–4 as .mdx
│   │   └── ai-tooling/            ← Expandable, same pattern
│   └── sources/                   ← Source + transcript viewer pages
│
├── pipeline/
│   ├── pull-transcript.mjs        ← YouTube captions via yt-dlp → .txt
│   ├── generate.mjs               ← transcript/synthesis + template → output (NEW)
│   ├── PIPELINE.md
│   ├── transcripts/
│   │   ├── rust-school/
│   │   ├── rust-solana/
│   │   └── ai-tooling/
│   └── synthesis/                 ← Extracted key ideas per source
│
├── content/                       ← Generated non-lesson content
│   ├── scripts/
│   │   ├── youtube/
│   │   └── instagram/
│   └── articles/
│
├── templates/                     ← One file per output type
│   ├── lesson.mdx
│   ├── youtube-script.md
│   ├── instagram.md
│   └── article.md
│
├── weblayout/                     ← Intake form (port 4322)
├── scoping-buddy/                 ← Pomodoro scoper (port 4321)
├── supabase/                      ← DB schema + migrations
├── _archive/
├── HANDOFF.md
├── ARCHITECTURE.md                ← Rewrite to reflect this structure
└── CLAUDE.md
```

---

## Pipeline

### Branch point — source type determines first step

| Source type | First step | Then |
|---|---|---|
| YouTube Video | `pull-transcript.mjs` → raw .txt saved to `pipeline/transcripts/<course>/` | synthesis |
| Google Drive recording | Manual paste into `pipeline/transcripts/<course>/session-N-transcript.txt` | synthesis |
| X post · Article · PDF | No transcript — source text used directly | synthesis direct |

### Stages

```
[Video]  → pull-transcript.mjs → pipeline/transcripts/<course>/<id>.txt
[Text]   → (skip)
           ↓
           Synthesis — extract key ideas → pipeline/synthesis/<name>.md
           ↓
           generate.mjs + template → output file
           ↓
           ├── Lesson      → docs/courses/<course>/<lesson>.mdx
           ├── YT script   → content/scripts/youtube/<name>.md
           ├── Instagram   → content/scripts/instagram/<name>.md
           └── Article     → content/articles/<name>.md
```

### Course is just a tag

The pipeline doesn't branch by course. `course` is a field on the Supabase `sources` row that determines which subfolder the output lands in. Adding a new course = adding a folder, not changing any logic.

### Agent use (Hermes or Claude)

Any agent can:
1. Read a transcript from `pipeline/transcripts/<course>/` or `sources.transcript` in Supabase
2. Call `generate.mjs --input <transcript-file> --template <type> --course <course>`
3. Get a completed output file written to the right folder automatically

---

## Data Layer (Supabase — unchanged)

**`sources` table** — one row per source

| Column | Notes |
|---|---|
| `url` | required |
| `type` | YouTube Video · X Post · Article · PDF · Google Drive |
| `course` | rust-solana · rust-school · ai-tooling |
| `transcript_status` | Not Pulled · Pulled · Failed · N/A (for text sources) |
| `transcript` | raw text — empty for X/article sources |

**`content` table** — one row per generated output

| Column | Notes |
|---|---|
| `source_id` | FK → sources |
| `content_type` | lesson · youtube-script · instagram · article · synthesis |
| `course` | drives folder routing |
| `body` | generated text |

---

## Mintlify (study layer)

- Replaces Notion for lesson viewing
- Reads `docs/` from GitHub — no API, no MCP, no auth issues
- `docs/courses/<course>/` = your study site, one .mdx per lesson/session
- `docs/sources/` = one .mdx per source — shows title, URL, type, course, transcript status, and transcript text. Human-readable index of everything that's been processed. Replaces Notion Sources DB as the viewer.
- `mint.json` controls nav, sidebar structure, branding

---

## What's Dropping

| Old | Replaced by | Why |
|---|---|---|
| Notion lesson pages | `docs/courses/` + Mintlify | Version-controlled, no API dependency |
| Notion Sources DB | Supabase `sources` + `docs/sources/` viewer | Single source of truth |
| Notion Kanban | Local `kanban-local.md` + GitHub Issues (optional) | Already working, no change needed now |
| Claude → Notion MCP writes | Claude writes .mdx files to repo | Simpler, faster, reviewable |

---

## What's New

| New | Purpose |
|---|---|
| `docs/` folder | Mintlify source — all study content lives here |
| `content/` folder | Scripts, articles, Instagram — non-lesson output |
| `generate.mjs` | transcript + template → output file. Callable by agent or human. |
| `docs/sources/` | Viewer for all sources + transcript status |
| `transcript_status: N/A` | Explicit signal for text sources that don't need a transcript pull |

---

## Templates

### Voice + Tone — applies to all templates
- **Reading level:** 10th grade. Plain English. No jargon without defining it first.
- **Tone:** Smart friend explaining over coffee. Direct, warm, never academic.
- **Concept structure:** Concept → Analogy → Code example → Why it matters (Solana/real-world connection)

### Template inventory

| # | Template | File | Status | Output destination |
|---|---|---|---|---|
| 1 | Session/Lesson Landing | `templates/lesson-landing.mdx` | Partial (LESSON-PLAN-TEMPLATE.md needs update) | `docs/.../session-N/index.mdx` |
| 2 | Lesson Synthesis | `templates/lesson-synthesis.mdx` | Partial (LESSON-TEMPLATE.md needs update) | `docs/.../session-N/lesson.mdx` |
| 3 | Exercise Page | `templates/exercise.mdx` | **Missing — needs writing** | `docs/.../session-N/exercise.mdx` |
| 4 | Source Viewer | `templates/source-viewer.mdx` | Partial (LESSON-SUMMARY-TEMPLATE.md close but wrong) | `docs/sources/<name>.mdx` |
| 5 | YouTube Script | `templates/youtube-script.md` | **Missing — needs writing** | `content/scripts/youtube/` |
| 6 | Instagram | `templates/instagram.md` | **Missing — needs writing** | `content/scripts/instagram/` |
| 7 | Article | `templates/article.md` | **Missing — needs writing** | `content/articles/` |

### Per-session page structure (3 pages per lesson/session)
Every session and lesson in every course gets exactly 3 pages:
1. `index.mdx` — landing page using lesson-landing template
2. `lesson.mdx` — synthesis using lesson-synthesis template. Requires transcript.
3. `exercise.mdx` — exercises using exercise template. 3 outcome check questions. Written for non-technical reader.

---

## Out of Scope (this spec)

- Building `generate.mjs` — that's implementation
- Mintlify setup / mint.json config — that's implementation
- Migrating existing Notion lesson content — separate task
- Supabase schema changes (minor column addition only: `N/A` status value)
- Voice tutor (Phase 6 — parked)
- Payment agent (Phase 4 — parked)
