# Buddy Tech — Repo Architecture

> How this repo is laid out and what each part does.

---

## Folder Map

```
buddy tech/
│
├── weblayout/              Local web tools (port 4322)
│   ├── public/
│   │   ├── index.html      Intake form — submit URLs to Supabase
│   │   ├── sources.html    Sources preview — what's been submitted
│   │   ├── architecture.html  System diagram (rendered from architecture.json)
│   │   ├── architecture.json  Architecture data — edit this, refresh diagram
│   │   ├── roles.html      PM view — roles + data flow
│   │   ├── app.js          Client-side JS for intake form
│   │   └── styles.css      Shared styles
│   ├── server.mjs          Express server — serves public/ + API endpoints
│   └── README.md           Start command + port
│
├── scoping-buddy/          Pomodoro scoping tool (port 4321)
│   │                       Reads HANDOFF.md + ENGINEERING-HANDOFF.md → generates scope card + timer
│   │                       NOT connected to Notion — local file read only
│   ├── public/             UI (scope-o-matic timer + card display)
│   ├── server.mjs          Server — /api/context, /api/scope, /api/cards
│   └── README.md           Start command + how it works
│
├── pipeline/               Data processing — transcripts + synthesis
│   ├── pull-transcript.mjs     Script: pull YouTube captions via yt-dlp
│   ├── SYNTHESIS-TEMPLATE.md   Template for writing synthesis docs
│   ├── PIPELINE.md             How the pipeline works end-to-end
│   ├── transcripts/
│   │   └── rust-school/        Raw transcripts for Rust School sessions
│   └── synthesis/              Processed synthesis docs (one per source)
│
├── lessons/                Local markdown drafts of lesson content
│   └── rust-school/        One .md per session (1–4)
│
├── templates/              Reusable lesson templates
│   ├── LESSON-TEMPLATE.md          Generic lesson structure
│   ├── LESSON-PLAN-TEMPLATE.md     Class page template
│   ├── LESSON-SUMMARY-TEMPLATE.md  Source/summary page template
│   ├── LEARNING-GUIDE-TEMPLATE.md  Study guide template
│   └── PROMPT.md                   Prompt template for Claude
│
├── supabase/               Database schema + migrations
│   ├── config.toml
│   └── migrations/
│       └── 20260519000000_init.sql   Creates sources + content tables
│
├── rust/                   Reference material (PDFs, RTFs — not tracked in git)
│
├── skills/                 Claude skills for specific pipeline tasks
│   ├── youtube-transcript/
│   ├── article-extractor/
│   ├── pdf/
│   ├── notebooklm/
│   ├── content-research-writer/
│   └── subagent-driven-development/
│
├── .vibebuddy/             VibeBuddy agent config + session files
│
├── _archive/               Stale files — kept for reference, not active
│
├── HANDOFF.md              ← Read this first every session. Single source of truth.
├── ARCHITECTURE.md         This file — repo structure
├── CLAUDE.md               Claude Code instructions
├── COURSE.md               17-lesson curriculum outline
├── kanban-local.md         Local Kanban mirror (sync with Notion each session)
├── workflow-status.md      Phase checklist
├── step-completion-log.md  Verified completions with artifacts
└── sources.csv             Local source queue (feeds Supabase once tables exist)
```

---

## What Each Layer Does

| Layer | Folder | Role |
|---|---|---|
| Intake | `weblayout/` | User drops a URL → form POSTs to Supabase `sources` |
| Storage | `supabase/` | All sources + generated content live here |
| Processing | `pipeline/` | Pull transcripts → write synthesis docs |
| Lesson drafts | `lessons/` | Local markdown before pushing to Notion |
| Study | Notion | Final lesson pages — where you actually study |
| Templates | `templates/` | Reusable structure for every content type |
| Tracking | `kanban-local.md`, `step-completion-log.md` | Session progress |

---

## Two Courses, One Pipeline

Both courses run the same pipeline. The only difference is where the video comes from.

| | Rust School | Learning Rust for Solana |
|---|---|---|
| **Source** | Google Drive (class recordings) | YouTube |
| **Transcript** | Pasted manually into `pipeline/transcripts/rust-school/` | Pulled via `pull-transcript.mjs` |
| **Content output** | Lesson + synthesis docs | Lesson + synthesis docs |
| **Notion destination** | 🏫 Rust School section | 🦀 Learning Rust for Solana section |

The pipeline stages (INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED) are identical for both. See `pipeline/PIPELINE.md`.

---

## Key Rules

- **One canonical file per thing.** Duplicates go to `_archive/`.
- **`HANDOFF.md` is the source of truth** — not this file, not any individual folder.
- **`_archive/` is not deleted** — it's for reference. Git excludes it via `.gitignore`.
- **`rust/` is reference only** — PDFs and RTFs, not tracked in git.
- **`pipeline/transcripts/` is write-once** — transcripts go in, never edited manually.

---

## Starting the Tools

```bash
# Intake form + sources preview + architecture diagram
node weblayout/server.mjs        # → http://127.0.0.1:4322

# Scoping buddy
node scoping-buddy/server.mjs   # → http://127.0.0.1:4321
```

## Building Supabase Tables (one-time setup)

```bash
npx supabase login
npx supabase link --project-ref sjpocroqycxdcwunuxch
npx supabase db push
```

This creates the `sources` and `content` tables. Required before the intake form can submit data.
