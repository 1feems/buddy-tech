# Buddy Tech — Repo Architecture

> How this repo is laid out, what each part does, and how the pipeline works.
> Last updated: 2026-06-06

---

## Two Repos

| Repo | Visibility | What lives here |
|---|---|---|
| `1feems/buddy-tech` | Private | Templates, pipeline, transcripts, rust-for-solana lessons, AI lessons |
| `1feems/rust-journey` | Public | Rust School lesson pages (the learner-facing output) |

Local paths:
- buddy-tech: `/Users/feems/Desktop/buddy tech`
- rust-journey: `/Users/feems/Desktop/rust-journey`

---

## Folder Map — buddy-tech

```
buddy tech/
│
├── lessons/
│   ├── solana/                 Everything Solana — the ecosystem is the subject
│   │   ├── rust-for-solana/    Rust concepts applied to Solana. Lessons 1–4 complete. Lesson 5 next.
│   │   │   ├── lesson-01-data-types/
│   │   │   ├── lesson-02-functions/
│   │   │   ├── lesson-03-modules/
│   │   │   └── lesson-04-module-system/
│   │   └── [ecosystem pages]   Solana Foundation content, program walkthroughs, protocol docs
│   ├── rust-school/            Local copy of Rust School content (source: rust-journey)
│   │   └── session-1/ ... session-8/
│   └── ai/                     AI/practitioner lesson pages
│
├── pipeline/
│   ├── PIPELINE.md             How content moves through the system — read this first
│   ├── AGENT-HANDOFF.md        Three-agent coordination protocol — status flow + handoff points
│   ├── ASSET-DEV.md            Asset Dev workflow — YouTube, Instagram, article generation
│   ├── pull-transcript.mjs     Pull YouTube captions via yt-dlp
│   ├── generate.mjs            Lesson Dev entry point: scaffold pages + Supabase write
│   ├── watch.mjs               Pipeline watcher: polls Supabase, triggers Asset Dev
│   ├── SYNTHESIS-TEMPLATE.md   Template for synthesis pages
│   ├── transcripts/
│   │   ├── rust-school/
│   │   │   ├── raw/            Paste raw RTF or txt recordings here
│   │   │   ├── cleaned/        Cleaned txt files ready for page generation
│   │   │   └── Sessions Inventory.txt
│   │   ├── rust-for-solana/
│   │   │   ├── raw/
│   │   │   ├── cleaned/
│   │   │   └── Sources Inventory.txt
│   │   └── ai/
│   │       ├── raw/
│   │       ├── cleaned/
│   │       └── Sources Inventory.txt
│   ├── synthesis/              Processed synthesis docs (one per source)
│   ├── qa/                     Post-video Q&A docs (optional supplement)
│   └── roster.md               All sources across all topics: link → lesson → status
│
├── templates/                  Canonical templates for all content types
│   ├── EDUCATION-TEMPLATE-GUIDE.md   Master guide — which template to use and when
│   ├── OVERVIEW-TEMPLATE.md
│   ├── LESSON-RECAP-TEMPLATE.md      Rust School only
│   ├── RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md   Rust School only
│   ├── HOMEWORK-TEMPLATE.md          Rust School only
│   ├── STUDY-GUIDE-TEMPLATE.md       rust-for-solana + AI (12 sections)
│   ├── PRACTITIONER-LESSON-TEMPLATE.md   rust-for-solana + AI
│   ├── EXERCISE-TEMPLATE.md
│   ├── LESSON-SUMMARY-TEMPLATE.md
│   ├── youtube-script.md
│   ├── instagram.md
│   └── article.md
│
├── content/                    Generated content output (content track)
│   ├── scripts/youtube/
│   ├── scripts/instagram/
│   └── articles/
│
├── docs/
│   ├── DOC-INVENTORY.md        Index of all project docs — read when unsure what a file is for
│   ├── agent-cards/            What each specialist agent does, produces, and responds to
│   │   ├── education-agent.md
│   │   ├── social-agent.md
│   │   └── video-agent.md
│   ├── profiles/               Tone, audience, templates, output location per topic
│   │   ├── rust-school.md
│   │   ├── solana.md
│   │   └── ai.md
│   └── superpowers/
│       ├── specs/              Design decisions and PRD
│       ├── plans/              Implementation plans
│       └── brainstorm/         Working brainstorm artifacts
│
├── weblayout/                  Local web server — port 4322
│   ├── public/
│   │   ├── index.html          Intake form
│   │   ├── sources.html        Sources preview
│   │   ├── architecture.html   System diagram
│   │   ├── app.js
│   │   └── styles.css
│   └── server.mjs
│
├── supabase/                   DB schema (not yet set up)
│   ├── config.toml
│   └── migrations/20260519000000_init.sql
│
├── skills/                     Claude skills for pipeline tasks
├── rust-practice/              Cargo project for Rust exercises
├── rust/                       Reference material (PDFs)
├── _archive/                   Stale files — reference only
│
├── HANDOFF.md                  ← Read first every session. Session state + next steps.
├── ARCHITECTURE.md             This file
├── CLAUDE.md                   Claude Code instructions (auto-read at session start)
├── AGENTS.md                   Agent instructions
└── COURSE.md                   17-lesson rust-for-solana curriculum outline
```

---

## Folder Map — rust-journey

```
rust-journey/
├── rust-school/
│   ├── README.md               Landing page with links to all sessions
│   ├── lessons/
│   │   └── session-N/          Sessions 1–6 complete
│   │       ├── 01-overview.md
│   │       ├── 02-lesson-recap.md
│   │       └── 03-study-guide.md
│   └── homework/
│       └── session-N/
│           └── homework.md
├── vocabulary/
│   └── glossary.md             Master glossary — sessions 1–6 populated
├── exercises/                  Placeholder
└── learning-notes/             Placeholder
```

---

## System Flow — How It All Works

```
                                    USER
                    State intent · Name topic or transcript section
                                      │
                                      ▼
                          PRIMARY SOURCE (always)
                  freecodecamp-learn-rust-complete-course.txt
                  (+ Rust School recordings · AI transcripts)
                                      │
                                      ▼
                          ORCHESTRATOR (Claude)
                   Read topic profile · Match agent cards · Route
                                      │
          ┌───────────────┬───────────┼───────────────┬───────────────┐
          ▼               ▼           ▼               ▼               ▼
  ┌─────────────┐ ┌─────────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────┐
  │  EDUCATION  │ │  RUST GAME  │ │  SOCIAL  │ │  VIDEO   │ │    APPLY    │
  │    AGENT    │ │    AGENT    │ │  AGENT   │ │  AGENT   │ │    AGENT    │
  │             │ │             │ │          │ │          │ │             │
  │ Overview    │ │ Routes to ↓ │ │ Tweet    │ │ YouTube  │ │ Apply Note  │
  │ Lesson      │ └──────┬──────┘ │ Thread   │ │ script   │ │ (AI track   │
  │ Synthesis   │        │        │ Instagram│ │ Illus.   │ │  only)      │
  │ Study guide │   ┌────┴────┐   │          │ │ brief    │ │             │
  │ Homework    │   ▼         ▼   │          │ │          │ └─────────────┘
  └──────┬──────┘ ┌──────┐ ┌──────┐└─────────┘└──────────┘
         │        │EXER- │ │FLASH-│
         │        │CISE  │ │CARD  │
         │        │AGENT │ │AGENT │
         │        │      │ │      │
         │        │game/ │ │game/ │
         │        │exer- │ │flash-│
         │        │cises/│ │cards │
         │        └──┬───┘ └──┬───┘
         │           │        │
         └───────────┴────────┴──────────────────────┐
                                                      ▼
  ┌───────────────────────────────────────────────────────────────┐
  │                      INFRASTRUCTURE LAYER                      │
  │                                                               │
  │  ┌───────────────┐  ┌──────────────┐  ┌─────────────────┐    │
  │  │   Supabase    │  │   Scripts    │  │     Skills      │    │
  │  │ pipeline state│  │ generate.mjs │  │   skills/       │    │
  │  │ source status │  │ watch.mjs    │  │   Claude skills │    │
  │  │ lesson state  │  │ pull-trans.. │  │                 │    │
  │  └───────────────┘  └──────────────┘  └─────────────────┘    │
  │                                                               │
  │  ┌─────────────────────────────────────────────────────────┐  │
  │  │                    System Memory                         │  │
  │  │  Topic profiles · Agent cards · Apply Notes              │  │
  │  │  docs/profiles/  docs/agent-cards/  docs/applied/        │  │
  │  │  Persists across sessions · feeds orchestrator           │  │
  │  └─────────────────────────────────────────────────────────┘  │
  └───────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
                                  OUTPUT
                     Education   → lessons/ or rust-journey/
                     Rust Game   → game/exercises/ and game/flashcards-*.html
                     Social+Video→ content/
                     Apply Notes → docs/applied/
```

**Specialists run per intent — one asset can trigger multiple agents in the same session.**

**The Rust Game Agent routes internally** — it receives a topic + timestamp range and dispatches to the Exercise Agent, the Flashcard Agent, or both.

**Agent cards (platform):** `docs/agent-cards/` — Education, Video, Social, Apply agents
**Agent cards (Rust Buddy):** `game/_docs/agent-cards/` — self-contained in the rust-bud repo. Do not route Rust Buddy build tasks through platform agents.
**Topic profiles:** `docs/profiles/` — tone, audience, templates, output location per topic

---

## Three Learning Tracks

| Track | Source | Output repo | Templates used |
|---|---|---|---|
| Rust School | Class recordings (Google Drive) | `rust-journey` | OVERVIEW, LESSON-RECAP, RUST-SCHOOL-STUDY-GUIDE, HOMEWORK |
| rust-for-solana | YouTube videos | `buddy-tech/lessons/solana/rust-for-solana/` | OVERVIEW, SYNTHESIS, PRACTITIONER-LESSON, STUDY-GUIDE, EXERCISE |
| AI | YouTube / articles / transcripts | `buddy-tech/lessons/ai/` | OVERVIEW, SYNTHESIS, PRACTITIONER-LESSON, STUDY-GUIDE, EXERCISE |

---

## Five Output Tracks

| Track | What it produces | Agent | Status |
|---|---|---|---|
| Study track | Lesson pages pushed to GitHub | Education Agent | Active |
| Game track | Practice exercises + flashcard decks → committed + pushed to GitHub for Vercel | Rust Game Agent → Exercise Agent / Flashcard Agent | Active |
| Content track | YouTube scripts, Instagram posts, articles | Social Agent / Video Agent | Automated — `watch.mjs` triggers on `lesson_dev_complete` |
| Apply track | Recommendations from AI transcripts → project decisions | Apply Agent | Template + folder exist — agent not yet built |

---

## Pipeline Flow

### Rust School

```
Drop transcript → pipeline/transcripts/rust-school/raw/
    ↓
Tell Claude: "Session N transcript is ready"
    ↓
Claude cleans → saves to cleaned/lesson-N-title.txt
    ↓
Claude updates Sessions Inventory.txt
    ↓
Claude generates 4 pages → rust-journey/rust-school/
    ├── lessons/session-N/01-overview.md
    ├── lessons/session-N/02-lesson-recap.md
    ├── lessons/session-N/03-study-guide.md
    └── homework/session-N/homework.md
    ↓
Claude commits + pushes to rust-journey
```

### rust-for-solana / AI

```
Drop transcript → pipeline/transcripts/[track]/raw/
    ↓
Tell Claude: topic + any context
    ↓
Claude reads transcript + existing lesson folders
    ↓
Claude generates 5 pages → buddy-tech/lessons/[track]/lesson-N/
    ├── 01-overview.md
    ├── 02-synthesis.md
    ├── 03-lesson.md
    ├── 04-study-guide.md
    └── 05-exercise.md
    ↓
Claude commits + pushes to buddy-tech
```

---

## Multi-Agent Coordination

Three agents coordinate via Supabase pipeline_status:

| Agent | Trigger | Output | Status it sets |
|---|---|---|---|
| Lesson Dev | New transcript dropped | 6 page stubs scaffolded via `generate.mjs` | `transcript_ready` → `lesson_dev_complete` |
| Asset Dev | `watch.mjs` detects `lesson_dev_complete` | YouTube script, Instagram, article stubs | `asset_dev_complete` |
| Apply Agent | AI track lesson complete | Apply Note at `docs/applied/` | `apply_complete` |

All three are wired. `watch.mjs` is the coordination layer — it runs in the background and fires Asset Dev automatically.

See `docs/AGENT-COORDINATION.md` for the full agent blueprint and how to reuse this pattern on other projects.

---

## Key Rules

- **No content without a transcript** — do not generate lesson pages from memory
- **One canonical file per thing** — duplicates go to `_archive/`
- **HANDOFF.md is the session source of truth** — not this file
- **rust-journey is public** — do not commit anything to it that shouldn't be public-facing
- **Docs updated before implementation** — update HANDOFF.md / ARCHITECTURE.md first, then build

---

## Run Commands

```bash
# Local web server — intake form + sources preview
node weblayout/server.mjs        # → http://127.0.0.1:4322

# Pull a YouTube transcript
node pipeline/pull-transcript.mjs <youtube-url>
# Requires: brew install yt-dlp

# Lesson Dev — scaffold all pages for a new session (run this first when transcript drops)
node pipeline/generate.mjs \
  --template lesson-dev \
  --course rust-school \
  --session 9 \
  --transcript pipeline/transcripts/rust-school/cleaned/lesson-9-title.txt \
  --title "Session Title"

# Mark lesson pages complete (triggers Asset Dev via watcher)
node pipeline/generate.mjs --status lesson_dev_complete --course rust-school --session 9

# Start the pipeline watcher (runs in background, auto-triggers Asset Dev)
export SUPABASE_URL="https://sjpocroqycxdcwunuxch.supabase.co"
export SUPABASE_SERVICE_KEY="your-key"
node pipeline/watch.mjs &

# Generate a single content asset manually
node pipeline/generate.mjs \
  --template youtube-script \
  --course rust-school \
  --session 9 \
  --transcript pipeline/transcripts/rust-school/cleaned/lesson-9-title.txt \
  --title "Session Title"
```

---

## Key Files

| File | Purpose |
|---|---|
| `HANDOFF.md` | Session state + next steps — read first |
| `CLAUDE.md` | Agent instructions — read at session start |
| `pipeline/PIPELINE.md` | Full pipeline walkthrough |
| `docs/DOC-INVENTORY.md` | What every doc is for and when to use it |
| `docs/superpowers/specs/2026-06-03-product-requirements.md` | PRD — what's built, what's next, multi-agent vision |
| `templates/EDUCATION-TEMPLATE-GUIDE.md` | Which template to use and when |
| `supabase/migrations/20260519000000_init.sql` | DB schema |
