# Doc Inventory

This is a plain-English inventory of key project docs, guides, templates, specs, and plans.

Use this when you are not sure what a file is for or whether you need to read it.

| File | What It Is | When To Use It | Why It Exists |
|---|---|---|---|
| `HANDOFF.md` | Current project resume doc | Start of a session or when picking work back up | Prevents losing decisions, active tasks, and exact next steps |
| `CLAUDE.md` | Shared agent instruction file | Start of a session | Gives agents the project rules before they touch files |
| `.vibebuddy/HANDOFF-TEMPLATE.md` | Template for future handoff docs | When updating or creating handoff structure | Keeps handoffs consistent and PM-friendly |
| `.vibebuddy/SCOPING-LEARNINGS.md` | Scoping log and workflow learning doc | When estimating work or recording actual task times | Helps Scoping Buddy learn task types and better estimates |
| `docs/AGENT-COORDINATION.md` | Full agent coordination blueprint — what each agent does, Supabase status flow, reuse guide for other projects | When building, debugging, or explaining the pipeline | The portable reference for the three-agent pattern |
| `docs/SUPABASE.md` | Database reference — tables, columns, pipeline status values, how agents use it | When working with Supabase or building agent coordination | Single reference for the DB schema and status flow |
| `pipeline/AGENT-HANDOFF.md` | Agent handoff protocol — how Lesson Dev, Asset Dev, and Apply Agent coordinate via Supabase | When building or debugging agent coordination | Defines triggers, handoff points, and status flow between agents |
| `pipeline/ASSET-DEV.md` | Asset Dev workflow — how to turn lesson pages into YouTube scripts, Instagram posts, and articles | When generating content from a completed lesson | Defines trigger, source priority, file naming, and writing standard for the content track |
| `templates/APPLY-TEMPLATE.md` | Template for Apply track output — maps AI learnings to project recommendations | When building an Apply Note from an AI-track lesson | Captures what to apply, what file it affects, and the decision (now / later / skip) |
| `docs/applied/` | Folder for all Apply Notes — one per AI transcript | When reviewing what AI learnings have been captured and actioned | Bridges study content and project decisions |
| `templates/EDUCATION-TEMPLATE-GUIDE.md` | Master guide for education templates | Before creating or changing lesson/study/exercise/homework templates | Explains reuse, optimize, or create rules so we do not start from scratch |
| `templates/OVERVIEW-TEMPLATE.md` | Canonical overview page template | When creating a session/lesson overview page | Defines the structure: recording link, terms list, key questions, pages nav |
| `pipeline/SYNTHESIS-TEMPLATE.md` | Canonical synthesis page template (13-section) | When creating a synthesis page from a transcript | Covers: overview, why it matters, key terms, summary, examples, Q&A, Solana connection |
| `templates/STUDY-GUIDE-TEMPLATE.md` | Canonical study guide template (15-section) | When generating a study guide after a lesson | Defines the approved study format: recap, terms, big idea, practice, Solana relevance, etc. |
| `templates/LESSON-SUMMARY-TEMPLATE.md` | General lesson template (Rust School) | When creating a lesson page for Rust School sessions | General Rust concept explanation with Solana connection at end |
| `templates/PRACTITIONER-LESSON-TEMPLATE.md` | Practitioner lesson template | When creating a lesson page for rust-for-solana or ai-subject | Concept taught in real professional context — Solana woven throughout, real use cases and examples, works for both courses |
| `templates/EXERCISE-TEMPLATE.md` | Hands-on coding exercise template | When creating an exercise page for any lesson | Step-by-step beginner format modelled on Rust Practice.md — starter code, explicit steps, expected output, common mistakes |
| `templates/PROMPT.md` | Generation prompt/template support doc | When building or adjusting AI generation prompts | Keeps source-to-lesson generation consistent |
| `templates/TEMPLATE-INVENTORY.md` | Older template inventory and review notes | When auditing existing templates | Records what templates existed and what issues were found |
| `templates/Updated templates/content template/HOW-TO-USE-TEMPLATES.md` | Older guide for using the updated content templates | When working with files inside `templates/Updated templates/` | Explains how those older template files were intended to be populated |
| `docs/superpowers/specs/2026-06-03-product-requirements.md` | Full PRD — what the product is, what's built, what's next, multi-agent vision, apply track | When orienting to the project or making architectural decisions | Single source of truth for product scope and build order |
| `docs/superpowers/specs/2026-05-28-study-guide-template-design.md` | Earlier study guide design spec | When checking the original study-guide decision trail | Captures why the learning guide became a fuller study guide |
| `docs/superpowers/specs/2026-05-29-education-template-system-design.md` | Approved education template system spec | When checking the design decision for the master template system | Records that one guide governs education templates and that generated drafts are reused |
| `docs/superpowers/plans/2026-05-29-education-template-system-implementation.md` | Implementation plan for the education template system | When applying the approved template work | Lists the exact build tasks and target files |

---

## Architecture

| File | What It Is | When To Use It |
|---|---|---|
| `SYSTEM-OVERVIEW.md` | Full system overview — Buddy Tech as a studio, client model, pipeline, agent inventory, open questions | Hand to an AI engineer for review, or read to understand how Buddy Tech and Rust Buddy connect |
| `ARCHITECTURE.md` | Repo structure, pipeline tracks, agent coordination overview | When orienting to the system or adding a new track/agent |
| `weblayout/public/architecture.html` | Visual architecture diagram — 4 specialist agents, output tracks, use cases | When presenting or reviewing the full system at a glance |
| `docs/AGENT-COORDINATION.md` | Full agent coordination blueprint — Supabase status flow, reuse guide | When building or debugging the pipeline |

---

## Agent Cards

One card per specialist agent. The orchestrator reads these to know what each agent does, what it needs, and what it produces.

**Platform agents** (`docs/agent-cards/`) — Buddy Tech pipeline:

| File | Agent | What It Produces |
|---|---|---|
| `docs/agent-cards/education-agent.md` | Education Agent | Study pages — overview, lesson, synthesis, study guide, exercise, homework |
| `docs/agent-cards/education-assets-agent.md` | Education Assets Agent | Formatted learning assets — flashcard decks, slide decks, exercise docs |
| `docs/agent-cards/social-agent.md` | Social Agent | Tweets, threads, Instagram posts |
| `docs/agent-cards/video-agent.md` | Video Agent | YouTube scripts, illustration briefs, short outlines |

**Rust Buddy agents** (`game/_docs/agent-cards/`) — self-contained in the rust-bud repo. Do not route Rust Buddy build tasks through platform agents.

| File | Agent | What It Produces |
|---|---|---|
| `game/_docs/agent-cards/rust-game-agent.md` | Rust Game Agent | Coordinator — routes to sub-agents |
| `game/_docs/agent-cards/practice-exercise-agent.md` | Practice Exercise Agent | Exercise HTML pages |
| `game/_docs/agent-cards/flashcard-agent.md` | Flashcard Agent | Flashcard deck HTML pages |

---

## Rust Buddy — Game Docs

All Rust Buddy build docs live inside `game/` (the rust-bud repo). Use these for any game-related work.

| File | What It Is | When To Use It |
|---|---|---|
| `game/_docs/GAME-HANDOFF.md` | Game session source of truth — build state, what's next, docs index | Start of every Rust Buddy session |
| `game/_docs/AGENT-ARCHITECTURE.md` | Pipeline visual, agent routing, content map | Understanding how game agents operate |
| `game/_design/DESIGN_SYSTEM.md` | Full UI spec — colors, typography, layout, nav | Before building any game page |
| `game/_design/rust-flashcards-visual-design.md` | Flashcard card anatomy, clip-path, gradients, icon rules | Before building any flashcard deck |
| `game/_docs/COPY.md` | All page-level copy — titles, descriptions, deck colors | Source of truth for all text on the site |
| `game/_docs/STYLE-GUIDE.md` | Voice, tone, reading level, copy rules | Before writing any game page content |
| `game/_docs/EXERCISE-PAGE-DESIGN.md` | Exercise page layout, tab structure, 6-exercise pattern | Before building an exercise page |
| `lessons/solana/rust-for-solana/VOCABULARY.md` | All Rust terms — deck map, content, page descriptions | Content source for all flashcard decks |

---

## Transcripts

Raw transcripts — source material only, never generate content from these directly. Clean and build lesson pages from them.

| File | Source | What It Covers |
|---|---|---|
| `pipeline/transcripts/solana/rust-for-solana/raw/freecodecamp-learn-rust-complete-course.txt` | freeCodeCamp — Learn Rust Programming Complete Course (YouTube, 2023, 1.1M views) | Full Rust language from scratch — data types through advanced topics. Exercise-based teaching: explains what and why before each exercise. Potential source for rust-for-solana lessons 1–15 and ordering review. |
| `pipeline/transcripts/solana/rust-for-solana/raw/ackee-intro-to-solana-and-blockchain.txt` | Ackee Blockchain Security YouTube | Intro to Solana and blockchain |
| `pipeline/transcripts/solana/rust-for-solana/raw/ackee-rust-101-for-solana.txt` | Ackee Blockchain Security YouTube | Rust 101 for Solana developers |
| `pipeline/transcripts/solana/rust-for-solana/raw/ackee-programming-model-1-programs-accounts-transactions.txt` | Ackee Blockchain Security YouTube | Programming Model I — programs, accounts, transactions |
| `pipeline/transcripts/solana/rust-for-solana/raw/ackee-programming-model-2-pdas-and-cpis.txt` | Ackee Blockchain Security YouTube | Programming Model II — PDAs and CPIs |
| `pipeline/transcripts/solana/rust-for-solana/raw/ackee-dev-debug-practices.txt` | Ackee Blockchain Security YouTube | Dev and debug practices |
| `pipeline/transcripts/solana/rust-for-solana/raw/ackee-technical-writing-bonus.txt` | Ackee Blockchain Security YouTube | Technical writing bonus |
| `pipeline/transcripts/solana/rust-for-solana/raw/lesson-15-anchor-introduction.txt` | YouTube | Anchor introduction |

---

## Quick Rule

If you are choosing or changing an education template, start with:

1. `templates/EDUCATION-TEMPLATE-GUIDE.md`
2. `templates/OVERVIEW-TEMPLATE.md` if the page is an overview
3. `pipeline/SYNTHESIS-TEMPLATE.md` if the page is a synthesis
4. `templates/STUDY-GUIDE-TEMPLATE.md` if the page is a study guide
5. The relevant spec or plan only if you need the decision history

If you are resuming project work, start with:

1. `HANDOFF.md`
2. `.vibebuddy/SCOPING-LEARNINGS.md` only if estimating or tracking task time

If you are working on Rust Buddy (exercises or flashcards), start with:

1. `game/_docs/GAME-HANDOFF.md`
2. `game/_docs/agent-cards/rust-game-agent.md`
3. `game/_docs/AGENT-ARCHITECTURE.md`

If you are routing a source to an agent, read:

1. `docs/agent-cards/` — find the right agent card for the output type
2. `ARCHITECTURE.md` — confirm the track and output path
