# Buddy Tech

Buddy Tech is an agent-orchestrated technical communications studio that helps technical teams transform complex knowledge into educational content, documentation, and product communications.

It operates a **client model**: a team or product brings source knowledge, defines an asset brief, and Buddy Tech's agent pipeline produces structured outputs — lesson pages, study guides, flashcard decks, practice exercises, YouTube scripts, and Instagram posts.

**Rust Buddy** (rustbuddy.vercel.app) is the first product built on the platform.
**Rust School (HerDAO)** is the founding client whose Rust for Solana sessions are the source content.

---

## How It Works

```
SOURCE
Raw transcript dropped into pipeline/transcripts/[track]/raw/
        │
        ▼
LESSON DEV — Education Agent
Produces 5 page types per lesson:
  overview · recap · study guide · homework · synthesis
Sets status: lesson_dev_complete → Supabase
        │
        ├─────────────────────────────────────────┐
        ▼                                         ▼
ASSET DEV                                    GAME TRACK
Auto-triggered by watch.mjs                  Manual trigger — topic + request type
  Video Agent  → YouTube script              Rust Game Agent dispatches to:
  Social Agent → Instagram post                Exercise Agent → exercises/[topic].html
                                               Flashcard Agent → flashcards/[deck].html
                                             Committed + pushed → Vercel auto-deploys
```

---

## Clients

| Client | Source | Asset brief | Assets produced |
|---|---|---|---|
| Rust School (HerDAO) | Live Rust for Solana sessions | Structured learning material | Lesson recaps, concept overviews, study guides, vocabulary, homework |
| Rust Buddy | Rust School lesson pages | Interactive learning product + audience growth | Exercise pages, flashcard decks, YouTube scripts, Instagram posts |

---

## Agent Inventory

### Platform agents

| Agent | Role |
|---|---|
| Education Agent | Produces lesson pages from transcript |
| Video Agent | Produces YouTube scripts — auto-triggered on lesson complete |
| Social Agent | Produces Instagram posts and articles — auto-triggered on lesson complete |
| Apply Agent | Extracts recommendations from AI/practitioner transcripts — planned |

### Rust Buddy agents (self-contained in `game/`)

| Agent | Role |
|---|---|
| Rust Game Agent | Coordinator — routes to sub-agents |
| Practice Exercise Agent | Builds exercise HTML pages |
| Flashcard Agent | Builds flashcard deck HTML pages |

---

## Repo Structure

```
buddy-tech/
├── pipeline/           Content intake, watcher, transcripts
├── lessons/            Lesson pages produced by Education Agent
├── content/            Scripts, posts, articles produced by content agents
├── docs/               Agent cards (platform), profiles, templates
├── game/               Rust Buddy — self-contained product (own GitHub repo)
├── SYSTEM-OVERVIEW.md  Full system architecture — start here for technical review
├── ARCHITECTURE.md     Detailed repo structure and pipeline wiring
├── HANDOFF.md          Session source of truth
└── SOUL.md             Agent operating principles
```

---

## Active Content Tracks

| Track | Source | Status |
|---|---|---|
| Rust for Solana | HerDAO Rust School transcript | Active |
| JavaScript for Solana | Planned | Not started |
| Python AI | Planned | Not started |

---

## Tech Stack

- **Agent runtime:** Claude Code (Claude Sonnet)
- **Orchestration:** Supabase (pipeline status), `watch.mjs` (event watcher)
- **Content:** Markdown → GitHub
- **Product (Rust Buddy):** Pure HTML/CSS/JS → Vercel via GitHub

---

For full system architecture, agent orchestration detail, and open engineering questions see [`SYSTEM-OVERVIEW.md`](./SYSTEM-OVERVIEW.md).
