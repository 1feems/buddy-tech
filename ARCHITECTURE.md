# Buddy Tech — Repo Architecture

> How this repo is laid out, what each part does, and how the pipeline works.

---

## Folder Map

```
buddy tech/
│
├── docs/                       Mintlify source — all course content lives here
│   ├── learn-rust/
│   │   ├── index.mdx               Learn Rust umbrella landing page
│   │   ├── rust-school/
│   │   │   ├── index.mdx           Rust School course landing
│   │   │   └── session-N/
│   │   │       ├── index.mdx       Session landing (recording link, topics, goal)
│   │   │       ├── lesson.mdx      Lesson synthesis (requires transcript)
│   │   │       └── exercise.mdx    Practice steps + outcome checks
│   │   └── rust-solana/
│   │       └── index.mdx           Learning Rust for Solana landing (coming soon)
│   ├── ai/
│   │   ├── index.mdx               AI umbrella landing
│   │   └── ai-tooling/
│   │       └── index.mdx           AI Tooling course landing
│   └── sources/                    Source viewer pages (one per tracked source)
│
├── mint.json                   Mintlify nav config — controls sidebar structure
│
├── content/                    Generated content output
│   ├── scripts/
│   │   ├── youtube/            YouTube scripts (one .md per video)
│   │   └── instagram/          Instagram carousel scripts
│   └── articles/               Long-form articles
│
├── pipeline/                   Data processing — transcripts + generation
│   ├── pull-transcript.mjs     Pull YouTube captions via yt-dlp
│   ├── generate.mjs            Transcript + template → output file
│   ├── PIPELINE.md             Pipeline stages explained end-to-end
│   ├── SYNTHESIS-TEMPLATE.md   Template for writing synthesis docs manually
│   ├── transcripts/
│   │   ├── rust-school/        Raw transcripts — paste Google Drive recordings here
│   │   ├── rust-solana/        Raw transcripts — YouTube via pull-transcript.mjs
│   │   └── ai-tooling/         Raw transcripts — YouTube or paste
│   └── synthesis/              Processed synthesis docs (one per source)
│
├── templates/                  Reusable MDX/MD templates for all content types
│   ├── lesson-synthesis.mdx    Lesson notes structure (concept → analogy → code → Solana)
│   ├── lesson-landing.mdx      Session/class landing page structure
│   ├── exercise.mdx            Exercise page (steps + outcome checks)
│   ├── source-viewer.mdx       Source viewer page (transcript status + generated content)
│   ├── youtube-script.md       YouTube script (hook → sections → CTA)
│   ├── instagram.md            Instagram carousel (6 slides + caption)
│   └── article.md              Long-form article (headline → sections → takeaway)
│
├── weblayout/                  Local web tools (port 4322)
│   ├── public/
│   │   ├── index.html          Intake form — submit URLs to Supabase
│   │   ├── sources.html        Sources preview
│   │   ├── architecture.html   System diagram
│   │   ├── roles.html          PM view — roles + data flow
│   │   ├── app.js              Intake form client JS
│   │   └── styles.css          Shared styles
│   ├── server.mjs              Express server — serves public/ + API endpoints
│   └── README.md               Start command + URL table
│
├── scoping-buddy/              Pomodoro scoping tool (port 4321)
│   │                           Reads HANDOFF.md + ENGINEERING-HANDOFF.md
│   │                           → generates scope card + pomodoro timer
│   │                           NOT connected to Notion
│   ├── public/                 UI
│   ├── server.mjs              /api/context, /api/scope, /api/cards
│   └── README.md               Start command + how it works
│
├── supabase/                   Database schema + migrations
│   ├── config.toml
│   └── migrations/
│       └── 20260519000000_init.sql   Creates sources + content tables
│
├── skills/                     Claude skills for specific pipeline tasks
├── rust/                       Reference material (PDFs — not tracked in git)
├── _archive/                   Stale files — kept for reference, not active (gitignored)
│
├── HANDOFF.md                  ← Read this first every session. Single source of truth.
├── ARCHITECTURE.md             This file
├── CLAUDE.md                   Claude Code instructions (read at session start)
├── COURSE.md                   17-lesson curriculum outline
├── kanban-local.md             Local Kanban mirror (sync with Notion each session)
├── workflow-status.md          Phase checklist
└── step-completion-log.md      Verified completions with artifacts
```

---

## Three User Journeys

| Who | What they do | Where |
|-----|-------------|-------|
| **Content Curator** (you adding sources) | Drop a URL in the intake form → it lands in Supabase | `weblayout/` → port 4322 |
| **Learner** (you studying) | Read session pages, do exercises | `docs/` → Mintlify (GitHub-synced) |
| **Agent Creator** (you or Hermes generating output) | `node pipeline/generate.mjs` → outputs lesson/script/article | `pipeline/` → `content/` or `docs/` |

---

## Pipeline — Five Stages

```
INTAKE → STORED → PROCESSED → ORGANIZED → STUDIED
```

| Stage | What happens | Tool |
|-------|-------------|------|
| INTAKE | Submit URL + metadata | Intake form (`weblayout/`) |
| STORED | Source row in Supabase `sources` table | Supabase |
| PROCESSED | Transcript pulled or pasted → `pipeline/transcripts/` | `pull-transcript.mjs` (YouTube) or manual paste (Google Drive) |
| ORGANIZED | `generate.mjs` reads transcript + template → writes output file | `pipeline/generate.mjs` |
| STUDIED | Lesson, exercise, script live in `docs/` or `content/` | Mintlify |

### Branch point: Video vs Text

- **YouTube / Google Drive** → transcript required → `generate.mjs --template lesson`
- **X Post / Article / PDF** → no transcript needed → `generate.mjs --template article` (reads source text directly)

### Multi-output from one transcript

One recording can generate multiple outputs:

```bash
node pipeline/generate.mjs --transcript pipeline/transcripts/rust-school/session-4.txt \
  --template lesson --course rust-school --session 4

node pipeline/generate.mjs --transcript pipeline/transcripts/rust-school/session-4.txt \
  --template youtube-script --course rust-school --title "Rust Collections Explained"
```

---

## Course Hierarchy

```
Learn Rust (umbrella)
├── Rust School           — foundation: variables → ownership → collections
└── Learning Rust for Solana  — bridge: Rust concepts → Solana programs

AI (umbrella)
└── AI Tooling            — prompting, agents, workflows
```

Each session has three pages: `index.mdx` (landing) → `lesson.mdx` (synthesis, needs transcript) → `exercise.mdx` (practice).

---

## Key Rules

- **One canonical file per thing.** Duplicates go to `_archive/`.
- **`HANDOFF.md` is the source of truth** — not this file.
- **`lesson.mdx` requires a transcript** — don't generate it without one.
- **`docs/` is Mintlify's source** — what's here is what learners see on the docs site.
- **`_archive/` is not deleted** — reference only, excluded by `.gitignore`.

---

## Starting the Tools

```bash
# Intake form + sources preview
node weblayout/server.mjs        # → http://127.0.0.1:4322

# Scoping buddy
node scoping-buddy/server.mjs   # → http://127.0.0.1:4321

# Mintlify docs preview (requires: npm install -g mintlify)
mintlify dev                     # → http://localhost:3000
```

## Generate Content

```bash
# Pull YouTube transcript
node pipeline/pull-transcript.mjs <youtube-url> pipeline/transcripts/rust-school/

# Generate lesson from transcript
node pipeline/generate.mjs \
  --transcript pipeline/transcripts/rust-school/session-4.txt \
  --template lesson \
  --course rust-school \
  --session 4

# Generate YouTube script
node pipeline/generate.mjs \
  --transcript pipeline/transcripts/rust-school/session-4.txt \
  --template youtube-script \
  --title "Rust Collections Explained"
```

## Supabase Setup (one-time)

```bash
npx supabase login
npx supabase link --project-ref sjpocroqycxdcwunuxch
npx supabase db push
```
