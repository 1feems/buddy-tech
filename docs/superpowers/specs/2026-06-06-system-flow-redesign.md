# Buddy Tech — System Flow Redesign
**Spec:** 2026-06-06
**Status:** Approved for implementation
**Scope:** Internal pipeline only — routing, agent cards, topic profiles, feedback loop
**Out of scope:** Commercial offering, client onboarding, Solana payment verification (→ Spec 2)

---

## The Problem With the Current System

The current pipeline is task-led with predetermined outputs. The folder you drop a transcript into determines everything — course, pages produced, output location. You cannot say "make a tweet from this lesson" or "here's a Solana article, route it to education." Tasks lead. Outcomes are fixed.

The new system is **intent-led**. You bring a written asset and tell Claude what you want. The orchestrator reads the right profile, matches the right agents, and routes. One asset can produce multiple outputs across multiple tracks in one session.

---

## Architecture — Three Layers

### Layer 1: Orchestrator (Claude)

Receives the written asset + user intent stated in plain English. Reads the topic profile, matches agent cards, routes to one or more agents. Does not produce content directly — delegates to specialists.

### Layer 2: Specialist Agents

Three agents, each with one role. They don't know about each other. The orchestrator decides which ones run.

### Layer 3: Feedback Loop

Performance signals (direct notes, analytics, in-session flags) flow back into agent cards and topic profiles. Nothing is hardcoded — every rule in the system can be updated through feedback.

---

## Input

Always a **written asset**: YouTube transcript, article, one-pager, doc. No content is produced without a source.

---

## User Intent (Step 2)

User states intent in plain English after dropping the asset:

> "Education for rust-for-solana plus a tweet for the builder audience"
> "This Solana article — make ecosystem social content and an illustration video brief"
> "Rust School session — full page set"

Claude extracts: **track(s)** + **client/topic** + **agent(s) to run**. One asset can trigger multiple agents in the same session.

---

## Agent Cards

### Education Asset Agent

**Role:** Turns a written asset into study and learning pages.

**Needs:** Written asset + topic profile

**Produces — fixed sets by client:**

| Client | Pages |
|---|---|
| Rust School | Overview, lesson recap, study guide, homework |
| rust-for-solana | Overview, synthesis, lesson, study guide, exercise |
| Solana ecosystem | Overview, lesson, study guide |
| AI | Overview, lesson, study guide, apply note |

**Optional extras:** Slide deck, illustration brief, visual explainer
*(Templates for extras are pending — available to request but not yet templated)*

**Rule:** Synthesis for rust-for-solana is NOT a lesson recap. It maps the Rust concept to a Solana use case — grounded in Solana ecosystem content already studied. The lesson page is the practitioner teaching page. They are two different things.

---

### Social Media Agent

**Role:** Turns any asset or finished lesson into short-form content.

**Needs:** Written asset OR finished lesson pages + topic profile

**Produces:** Tweet, thread, Instagram post

**Works across:** All topics

**Note:** Does not require education pages to run first. Can work directly from the raw asset.

---

### Video Agent

**Role:** Turns any asset or finished lesson into video-ready content.

**Needs:** Written asset OR finished lesson pages + topic profile

**Produces:** YouTube script, illustration video brief, short video outline

**Works across:** All topics

**Note:** Does not require education pages to run first. Can work directly from the raw asset.

---

## Topic Profiles

Each profile shapes HOW agents write — tone, audience, frame, templates. The agent does the job; the profile tells it who it's writing for.

---

### Rust School

**Audience:** Beginner Rust learner in an instructor-led class (Sanjay's students)

**Purpose:** Understand and retain what was taught in class

**Tone:** Friendly, plain English, 10th grade — smart friend explaining over coffee, never academic

**Default agent:** Education Asset Agent

**Templates:** OVERVIEW, LESSON-RECAP, RUST-SCHOOL-STUDY-GUIDE, HOMEWORK

**Output:** `rust-journey/rust-school/session-N/`

**Feedback signals:** Student comprehension, exercise completion, Q&A quality

---

### Solana

Two distinct audiences under one topic family:

**Builder audience**
- Who: At the intersection of crypto + AI + agents. Technical but needs things framed around what to build, not theory.
- Purpose: Understand what's happening in the Solana/AI/agents ecosystem, learn Rust to build payable agents on payment rails
- Tone: Practical, anchored to real programs and use cases, never academic
- rust-for-solana sits here — Rust is learned because the goal is building agents on Solana

**Retail audience**
- Who: Non-technical, curious about crypto/Solana projects
- Purpose: Plain English translations of what projects are actually doing
- Tone: Accessible, interesting, no jargon without definition

**Sub-tracks:**
- `rust-for-solana` → Education Asset Agent (fixed 5-page set). Synthesis tied to a real Solana use case.
- `ecosystem` → Social Agent or Video Agent by default. Builder lens — what's happening at the crypto/AI intersection.
- `retail translation` → Social Agent or Video Agent. Take a project or protocol and explain it like a smart friend.

**Templates:** PRACTITIONER-LESSON, RUST-FOR-SOLANA-SYNTHESIS, STUDY-GUIDE, EXERCISE, OVERVIEW

**Output:** `buddy-tech/lessons/solana/`

**Feedback signals:** Comprehension, engagement on ecosystem content

---

### AI

**Audience:** Two jobs running in parallel:
1. Internal — improving the Buddy Tech pipeline and system using AI techniques
2. External — practitioners who want to stay relevant: what's happening in AI, how it changes workflow, what's worth building with

**Purpose:**
- Internal: apply notes, system improvement decisions
- External: practitioner relevancy recaps, workflow guides, AI tooling breakdowns

**Tone:**
- Internal: direct and practical
- External: opinionated, cuts through noise — "here's what matters and why"

**Default agent:**
- Internal → Apply note (Education Asset Agent, apply note format)
- External → Social Agent or Video Agent

**Templates:** PRACTITIONER-LESSON, apply note format

**Output:** `buddy-tech/docs/applied/` (internal), `content/` (social/video)

**Feedback signals:** System improvements shipped, social engagement

---

## System Flow

```
WRITTEN ASSET (transcript / article / doc / one-pager)
           ↓
USER STATES INTENT (plain English)
"education for rust-for-solana + a tweet for the builder audience"
           ↓
ORCHESTRATOR (Claude)
  1. Reads topic profile
  2. Matches agent card(s)
  3. Routes — one or more agents run
           ↓
    ┌──────────────────────────────────────┐
    │  SPECIALIST AGENTS (run in parallel) │
    │  Education Agent → lesson pages      │
    │  Social Agent    → tweet/post        │
    │  Video Agent     → script/brief      │
    └──────────────────────────────────────┘
           ↓
OUTPUT committed to right folder / repo
           ↓
FEEDBACK LAYER
  • Tell Claude directly → agent card or profile updated
  • Drop performance data → tone/format adjusted
  • Flag bad output in the moment → template issue logged + fixed
           ↓
Better output next run
```

---

## Feedback Layer — How It Works

Three signal types, all valid:

| Signal | Example | What updates |
|---|---|---|
| Direct instruction | "This tweet format isn't landing" | Social Agent card or Solana profile |
| Performance data | Paste analytics showing low engagement | Profile tone, output format |
| In-session flag | "This isn't right" during a session | Template logged as issue, fixed before next run |

Feedback writes to:
- **Topic profiles** — tone, audience framing, writing standard
- **Agent cards** — output structure, what the agent produces
- **Templates** — page structure, section order, what to include

---

## What This Spec Does NOT Cover

The commercial layer — how external clients hire agents, task verification, Solana payment integration — is **Spec 2**. It builds on this foundation and gets its own design session.

---

## Files To Create or Update During Implementation

| File | Action |
|---|---|
| `docs/agent-cards/education-agent.md` | Create |
| `docs/agent-cards/social-agent.md` | Create |
| `docs/agent-cards/video-agent.md` | Create |
| `docs/profiles/rust-school.md` | Create |
| `docs/profiles/solana.md` | Create |
| `docs/profiles/ai.md` | Create |
| `ARCHITECTURE.md` → System Flow section | Update |
| `AGENTS.md` | Update to reflect new agent roles |
| `HANDOFF.md` | Update at session end |
