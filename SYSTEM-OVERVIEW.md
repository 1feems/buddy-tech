# Buddy Tech — System Overview

Last updated: 2026-07-04
Status: Active

For: AI engineers, technical reviewers, collaborators onboarding to the system.

---

## What Buddy Tech Is

Buddy Tech is an agent-orchestrated technical communications studio that helps technical teams transform complex knowledge into educational content, documentation, and product communications.

It operates as a **client-service model**: a team or product brings source knowledge (transcripts, sessions, documentation), defines an asset brief, and Buddy Tech's agent pipeline produces structured outputs against that brief — lesson pages, study guides, flashcard decks, practice exercises, YouTube scripts, Instagram posts, and product pages.

**Rust Buddy** is the first product built on the platform. **Rust School (HerDAO)** is the founding client whose source content validated the pipeline.

---

## The Client Model

```
BUDDY TECH
Agent-orchestrated technical communications studio
          │
          ├── CLIENT: Rust School (HerDAO)
          │     Source: Live session recordings (Rust for Solana course)
          │     Brief: Transform sessions into structured learning material
          │     Assets produced:
          │       - Lesson recaps
          │       - Concept overviews
          │       - Study guides
          │       - Vocabulary sets
          │       - Homework sets
          │     Asset type: Educational
          │
          └── CLIENT: Rust Buddy
                Source: Rust School lesson pages (downstream of above)
                Brief: Build an interactive learning product + grow its audience
                Assets produced:
                  - Practice exercise pages (product build)
                  - Flashcard decks (product build)
                  - YouTube scripts (communication)
                  - Instagram posts (communication)
                Asset type: Educational + Communication
```

**The connection:** Rust School content feeds the Buddy Tech pipeline. The pipeline produces lesson pages. Those lesson pages are the source for Rust Buddy's game content. Rust School and Rust Buddy are sequential clients — the output of one feeds the brief of the other.

---

## Origin

The pipeline was initially validated while working through the HerDAO Rust School — a structured Rust for Solana course delivered in live sessions. Each session became a pipeline input: raw transcript in, structured learning outputs out. The process worked. Rust Buddy was then built as the first product to serve those outputs to learners interactively.

The Rust School is the founding dataset. Future clients would follow the same intake model with their own source content and asset briefs.

---

## System Architecture

### Two repos, one pipeline

| Repo | Purpose | Deploys to |
|---|---|---|
| `buddy-tech` (private) | Pipeline, agents, lesson pages, content assets | GitHub only |
| `rust-bud` (public) | Rust Buddy interactive product | Vercel → rustbuddy.vercel.app |

The `buddy-tech` repo contains the pipeline engine. The `rust-bud` repo is the first product output — it receives committed files from game-track agents and deploys automatically via Vercel.

### Content flow

```
SOURCE
Raw transcript (.txt)
dropped into pipeline/transcripts/[track]/raw/
        │
        ▼
LESSON DEV (Education Agent)
generate.mjs scaffolds pages
Claude produces 5 page types per lesson:
  - Overview
  - Lesson recap
  - Study guide
  - Homework
  - Synthesis
Writes status: lesson_dev_complete → Supabase
        │
        ├──────────────────────────────────────────┐
        ▼                                          ▼
ASSET DEV (auto-triggered by watch.mjs)      GAME TRACK
Social Agent → Instagram post                Rust Game Agent routes to:
Video Agent  → YouTube script                  Exercise Agent → exercises/[topic].html
                                               Flashcard Agent → flashcards/[deck].html
                                            Committed + pushed → Vercel deploys
```

---

## Agent Inventory

### Buddy Tech agents (platform-level)

| Agent | Card | Role | Trigger |
|---|---|---|---|
| Education Agent | `docs/agent-cards/education-agent.md` | Produces lesson pages from transcript | Manual — lesson dev session |
| Education Assets Agent | `docs/agent-cards/education-assets-agent.md` | Scaffolds study materials | Manual |
| Video Agent | `docs/agent-cards/video-agent.md` | Produces YouTube scripts from lesson pages | Auto — `watch.mjs` on `lesson_dev_complete` |
| Social Agent | `docs/agent-cards/social-agent.md` | Produces Instagram posts and articles | Auto — `watch.mjs` on `lesson_dev_complete` |
| Apply Agent | *(not yet built)* | Extracts recommendations from AI transcripts | Planned |

### Rust Buddy agents (product-level — self-contained in `rust-bud` repo)

| Agent | Card | Role | Trigger |
|---|---|---|---|
| Rust Game Agent | `_docs/agent-cards/rust-game-agent.md` | Coordinator — routes to sub-agents | Manual — topic + request type |
| Practice Exercise Agent | `_docs/agent-cards/practice-exercise-agent.md` | Builds exercise HTML pages | Dispatched by Rust Game Agent |
| Flashcard Agent | `_docs/agent-cards/flashcard-agent.md` | Builds flashcard deck HTML pages | Dispatched by Rust Game Agent |

---

## Orchestration Pattern

**Platform level (Buddy Tech):** Sequential with automated handoff. Lesson Dev runs first. `watch.mjs` polls Supabase and fires Asset Dev automatically when `lesson_dev_complete` is set. Three agents coordinate through shared pipeline status in Supabase.

**Product level (Rust Buddy):** Hierarchical with manual trigger. A user requests a build (topic + type). The Rust Game Agent checks for existing files, then dispatches to the Exercise Agent, the Flashcard Agent, or both. Sub-agents produce HTML files, commit, and push. Vercel deploys automatically.

**The handoff between levels is currently manual:** lesson pages produced by the Education Agent are the content source for game-track agents. An agent or user reads the lesson pages and passes the relevant content to the game build. Automating this handoff is a planned improvement.

---

## Active Content Tracks

| Track | Source | Client | Status |
|---|---|---|---|
| Rust for Solana | HerDAO Rust School transcript | Rust School + Rust Buddy | Active |
| JavaScript for Solana | Planned | TBD | Not started |
| Python AI | Planned | TBD | Not started |

---

## Output Tracks

| Track | What it produces | Agent | Status |
|---|---|---|---|
| Study track | Lesson pages — overview, recap, study guide, homework, synthesis | Education Agent | Active |
| Game track | Exercise pages + flashcard decks → Rust Buddy | Game Agents | Active |
| Content track | YouTube scripts, Instagram posts, articles | Video Agent / Social Agent | Active — auto-triggered |
| Apply track | Recommendations from AI/practitioner source content | Apply Agent | Planned — template exists |

---

## Current Build State

### Rust Buddy (rustbuddy.vercel.app)

| Section | Built | Remaining |
|---|---|---|
| Exercise pages | 6 of 14 (Variables → Ownership) | Borrowing → Flow Control (8 pages) |
| Flashcard decks | 6 of 13 (Values → Borrowing) | Strings → Flow (7 decks) |
| Resource pages | 0 | Planned after flashcards complete |
| Game levels | Placeholder | Low priority |

### Buddy Tech pipeline

| Component | Status |
|---|---|
| Lesson Dev (Education Agent) | Active |
| Asset Dev (Video + Social) | Active — auto-triggered |
| Supabase coordination | Wired |
| Apply Agent | Template exists — agent not built |
| Platform-to-product handoff automation | Planned |

---

## Open Questions for Review

1. **Handoff automation** — the bridge between Buddy Tech lesson output and Rust Buddy game builds is currently manual. What's the right trigger and format for automating this?
2. **Client intake model** — when a second client comes in, what does onboarding look like? Topic profiles exist (`docs/profiles/`) but there's no formal intake spec.
3. **Agent card format** — are the current agent cards (read order, build steps, rules) sufficient for consistent agent execution, or do they need a more structured schema?
4. **State management** — Supabase tracks `lesson_dev_complete` and `asset_dev_complete`. What additional state would make the orchestration more observable?
5. **Rust Buddy scaling** — the game currently has one content source (Rust for Solana transcript). How should new content tracks plug into the game build pipeline?

---

## Key Docs

| Doc | Location | What it covers |
|---|---|---|
| ARCHITECTURE.md | `buddy-tech/` | Full repo structure, pipeline flow, agent wiring |
| PIPELINE.md | `buddy-tech/pipeline/` | Content intake, output tracks, template references |
| SOUL.md | `buddy-tech/` | Agent values and operating principles |
| AGENT-ARCHITECTURE.md | `buddy-tech/game/` | Rust Buddy pipeline visual, agent routing |
| GAME-HANDOFF.md | `buddy-tech/game/` | Rust Buddy current build state |
| COPY.md | `buddy-tech/game/_docs/` | All page-level copy for Rust Buddy |
| STYLE-GUIDE.md | `buddy-tech/game/_docs/` | Voice, tone, and writing rules |
