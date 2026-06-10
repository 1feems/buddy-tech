# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## START HERE NOW — Next Session

**As of Session 29 (2026-06-10): Doc alignment, lesson renames, vocabulary doc, and interactive learning brainstorm in progress. ✅**

---

## COURSE STRUCTURE — Read This First

There are three distinct things in this repo. Do not conflate them.

### 1. Module 0 — Project Reference (`lessons/solana/rust-for-solana/module-0-intro/`)
Context pages for the user's projects — not for studying. Source material for slide decks, intro videos, and explaining the work to others. Three pages: What is Solana & Rust, Why Rust, Rust and Blockchain.

### 2. Ackee School — Primary Learning Path (`lessons/solana/ackee-school/`)
**This is the main curriculum.** Five lessons that teach Rust and Solana together, in the right order for a practitioner. Use this first, always.

| Lesson | Topic | Pages |
|---|---|---|
| 1 | Intro to Solana and Blockchain | overview + synthesis |
| 2 | Rust 101 for Solana Developers | full 5 pages |
| 3 | Programming Model I — Programs, Accounts, Transactions | full 5 pages |
| 4 | Programming Model II — PDAs and CPIs | full 5 pages |
| 5 | Dev and Debug Practices | full 5 pages |
| Bonus | Technical Writing | overview + synthesis |

Then: Lesson 15 (Anchor + Solana) using `pipeline/transcripts/solana/rust-for-solana/raw/lesson-15-anchor-introduction.txt` — not yet built.

### 3. rust-for-solana 15-lesson map — Topic Guide + Deep Reference (`lessons/solana/rust-for-solana/`)
A topic map, not the curriculum. Shows every Rust concept needed for the subscription contract and why. Use it to find reference material when a specific concept from the Ackee course needs more depth.

**What Ackee covers vs gaps:**

| rust-for-solana topic | Covered by Ackee? |
|---|---|
| Lessons 1–2 (data types, functions) | ✅ Ackee Lesson 2 (Rust 101) |
| Lessons 3–4 (modules) | ✅ Ackee Lesson 2 + Dev/Debug |
| Lesson 5 (ownership + borrowing) | ✅ Ackee Lesson 2 |
| Lessons 6–7 (structs, enums) | ✅ Ackee Lesson 2 |
| Lesson 8 (collections) | ❌ Needs source |
| Lesson 9 (error handling) | ✅ Ackee Lesson 2 |
| Lessons 10–11 (traits, generics, lifetimes) | ✅ Ackee Lesson 2 |
| Lesson 12 (closures + iterators) | ❌ Needs source |
| Lesson 13 (smart pointers) | ❌ Needs source (low priority) |
| Lesson 14 (testing) | ✅ Ackee Lesson 5 |
| Lesson 15 (Anchor + Solana) | ✅ Full 5 pages built |

Only pull new YouTube videos if a gap concept is actually blocking progress on the contract.

---

### What was done this session (Session 29 — 2026-06-10)

- **AGENTS.md** — updated: Codex role expanded (UI + components), practitioner transcript path corrected to `pipeline/transcripts/ai/`, exercise numbering fixed (05 vs 06), AI track synthesis path added, `docs/tasks/` added as coordination tool
- **rust-for-solana lesson folders renamed** — lesson-1 through lesson-9 → lesson-01 through lesson-09 (zero-padded so GitHub sidebar sorts correctly)
- **Lesson 05 (Ownership + Borrowing)** — 03-lesson, 04-study-guide, 05-exercise built from Ackee Lesson 2 source
- **VOCABULARY.md** — created at `lessons/solana/rust-for-solana/VOCABULARY.md` — all key terms from lessons 01–11 and 15 in one table (term, what it is, when it's used). Lessons 08, 12, 13 pending source videos.
- **BDD/ADR/PRD talk** — transcript cleaned and saved to `pipeline/transcripts/ai/cleaned/bdd-adr-prd-wtf-decisions.txt`. Synthesis and Apply Note not yet written.
- **Interactive learning brainstorm** — in progress. User finds static exercises hard to retain. Exploring game-based or contract-building approach.

---

### Next session — pick up here

**Priority 1 — Interactive learning design (active brainstorm)**
User cannot retain from static exercises. Goal: make practice more interactive and memorable.
Two directions being explored:
1. Build a game using the VOCABULARY.md terms and lesson concepts (Codex is already building flashcards in `game/`)
2. Build toward the subscription contract directly — learning by doing the real thing
Decision not made yet — pick up the brainstorm first.
See: `game/` folder and `docs/superpowers/specs/2026-06-10-rust-vocabulary-flashcards-prd.md` for what Codex built.

**Priority 2 — Complete remaining rust-for-solana lesson pages (lessons 06–07, 09–11, 14)**
These lessons need 03-lesson, 04-study-guide, 05-exercise built from Ackee source.
Lesson 05 is done — use it as the format template.
Source: `lessons/solana/ackee-school/lesson-2-rust-101/` (lessons 06, 07, 09, 10, 11) and `lesson-5-dev-debug/` (lesson 14).

**Priority 3 — BDD/ADR/PRD talk: synthesis + Apply Note**
Cleaned transcript exists. Still need:
- `lessons/ai/bdd-adr-prd-wtf/02-synthesis.md`
- `docs/applied/2026-06-10-decisions-for-ai-apply-note.md`
Task doc: `docs/tasks/bdd-adr-prd-wtf-task.md`

**Lessons 08, 12, 13 (Collections, Closures, Smart Pointers)** — still need YouTube sources from user before pages can be built.

---

### What was done in Session 28 (2026-06-10)

- **rust-for-solana Lessons 5–14** — overview + synthesis built for all. Covered lessons reference Ackee School. Gap lessons (8, 12, 13) have stub pages noting no source yet.
- **Lesson 15 (Anchor)** — full 5 pages built from transcript: overview, synthesis, lesson, study guide, exercise
- **rust-for-solana README** — updated to show all 15 lessons with status (✅, ⚠️) and source links

---

### Previously (sessions 25–28) — pick up here

**Priority 2 — Start writing the subscription contract**
All prerequisite lessons are built. The next step is to actually write the Anchor program.
Start with Lesson 15 Exercise — that scaffolds the account structs and instruction stubs.
Contract lives in its own folder: create `/Users/feems/Desktop/buddy tech/contract/` or a separate repo.

**Priority 3 — Rust School: Session 7 transcript incoming**
When transcript arrives, build 4 pages → push to both repos (buddy-tech + RustSchool-xyz).

---

**As of Session 25 (2026-06-06): System flow redesign implemented. Agent cards + topic profiles live. ✅**

### What was done this session
- System flow redesign spec (`docs/superpowers/specs/2026-06-06-system-flow-redesign.md`) implemented
- Three agent cards created: `docs/agent-cards/education-agent.md`, `social-agent.md`, `video-agent.md`
- Three topic profiles created: `docs/profiles/rust-school.md`, `solana.md`, `ai.md`
- `ARCHITECTURE.md` System Flow diagram updated — now shows intent-led orchestrator model with specialists horizontal and infrastructure layer below
- `AGENTS.md` updated — new orchestrator layer, specialist agent roles, pointers to agent cards and profiles
- `architecture.html` rewritten — simple static visual matching the new system (open at http://127.0.0.1:4322/architecture.html)
- The pipeline is now intent-led: drop a written asset + state intent → orchestrator routes to the right agents
- **Optimization Agent** identified as a 4th specialist — extracts build plan items and reusable patterns from any source. Not yet built — agent card pending.
- **Commercial direction captured:** agents are the product, Buddy Tech is Client 0. Solana Foundation = Client 1, Rust School Season 2 = Client 2 (example). Payment: on-chain or Stripe. Strategy: test agents independently first, find market fit, then build commercial layer (Spec 2).

**As of Session 24 (2026-06-03): Source taxonomy rebuilt. Synthesis redefined. Subscriptions map written. Folder restructure complete. ✅**

### What was done in Session 24
- Synthesis for rust-for-solana redefined — no longer a lesson recap, now maps each Rust concept to the payable agent architecture
- New `RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md` created — short, focused, project-connected
- Exercise rule updated — every exercise must include a "your agent" component, not just abstract Rust drills
- Source type taxonomy split into four: Rust School, rust-for-solana, Solana Ecosystem, Practitioner
- New transcript folders: `pipeline/transcripts/solana/` and `pipeline/transcripts/practitioner/`
- `lessons/rust-for-solana/` moved to `lessons/solana/rust-for-solana/` — Solana is the top-level subject
- `generate.mjs` COURSE_ROUTES updated to match new path
- Subscriptions video (`subscriptions-solana.rtf`) placed in `pipeline/transcripts/solana/raw/`
- Apply Note written: `docs/applied/2026-06-03-solana-subscriptions-synthesis-map.md` — maps subscriptions architecture to Lessons 1–4 synthesis + exercise anchors
- Starter prompts added to `AGENTS.md` for Hermes and Codex
- Asset creation comms flow documented in `AGENTS.md` — three-layer model, task file as bridge

**As of Session 23 (2026-06-03): Pipeline wired, coordination docs complete.**
**As of Session 21 (2026-06-01): rust-journey public repo created.**

---

### Next session — pick up here

**The system flow redesign is done. The agent cards and profiles exist. Next step is to use the new system.**

**Commercial direction (capture — not building yet):**
Agents are the product. Buddy Tech is Client 0 (proof of concept). Solana Foundation = Client 1, Rust School Season 2 = Client 2 (example). Payment can be on-chain (Solana) or Stripe. Do NOT design the commercial layer yet — strategy is to run the agents independently, deliver real assets, and find market fit first. Spec 2 gets written once there's signal on what clients actually want.

**Step 1 — Read the subscriptions map before doing anything else**
`docs/applied/2026-06-03-solana-subscriptions-synthesis-map.md`
This has every Rust concept mapped to the Solana subscriptions payment architecture, plus exercise anchors for each lesson. This is the context for all of Priority 1.

---

**Priority 1 — Rewrite synthesis + exercises for Lessons 1–4**

Each lesson lives in `lessons/solana/rust-for-solana/lesson-N-*/`

For each lesson do two things:
1. Rewrite `02-synthesis.md` — use `templates/RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md`. The subscriptions map has the exact content for each lesson. Keep it short and concrete.
2. Update `05-exercise.md` — add a "your agent" section at the end. The exercise should end with a practical question tied to building a payable study guide agent. The subscriptions map has an exercise anchor for each lesson.

Do Lesson 1 first, show the user, get feedback, then do 2–4.

---

**Priority 2 — Explore illustrative lessons**

User wants to explore making visual/illustrated versions of lesson pages or synthesis pages.
Reference: `https://github.com/helloianneo/ian-xiaohei-illustrations`

Read the repo first. Then ask the user what they want illustrated — a lesson? The payment flow? The agent coordination diagram? Do not build until they choose.

---

**Priority 3 — Rust School (when transcript arrives)**

When a transcript drops, run `generate.mjs --template lesson-dev` to scaffold stubs, then fill them:

| File | Template | Repo |
|---|---|---|
| `session-N/01-overview.md` | `OVERVIEW-TEMPLATE.md` | rust-journey |
| `session-N/02-lesson-recap.md` | `LESSON-RECAP-TEMPLATE.md` | rust-journey |
| `session-N/03-study-guide.md` | `RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` | rust-journey |
| `homework/session-N/homework.md` | `HOMEWORK-TEMPLATE.md` | rust-journey |
| `session-N/02-synthesis.md` | `SYNTHESIS-TEMPLATE.md` | buddy-tech |
| `session-N/06-exercise.md` | `EXERCISE-TEMPLATE.md` | buddy-tech |

After pages are done: update `rust-journey/rust-school/README.md`, mark `lesson_dev_complete` in Supabase, create a Hermes task file in `content/queue/pending/` if content assets are wanted.

**Asset creation flow:** See `AGENTS.md → Asset Creation — Comms Flow`. Hermes reads lesson pages only — not transcripts. The task file in `content/queue/pending/` tells Hermes exactly which pages to read.

---

**rust-for-solana:** Lessons 1–4 complete, Lesson 15 transcript pulled. Waiting on YouTube URLs for Lessons 5–14 — user compiling Excel sheet. No transcript = do not build.

**Rust School:** Next class transcript incoming. Follow the new pipeline above when it arrives.

Lesson order (rust-for-solana, 15 total):
1 Data Types ✅ · 2 Functions ✅ · 3 Basic Modules ✅ · 4 Full Module System ✅
5 Ownership + Borrowing · 6 Structs · 7 Enums · 8 Collections · 9 Error Handling
10 Traits · 11 Generics + Lifetimes · 12 Closures + Iterators · 13 Smart Pointers
14 Testing · 15 Solana + Anchor ✅ (transcript pulled)

---

## What This Is

**Buddy Tech** is a personal learning tool for a non-technical founder learning Rust (and later Solana). It is also a **client use case for an agent pipeline** — the pipeline that builds lesson content from transcripts is the real product. Rust School is the client. Both courses are the proof of concept.

**Find docs here:** `docs/DOC-INVENTORY.md` — what each guide, template, spec, and plan doc is for.

**Core loop:**
1. User drops a transcript into `pipeline/transcripts/`
2. Claude reads it and builds lesson pages in `lessons/`
3. Pages are committed and pushed to GitHub
4. User studies on GitHub — reads pages, does exercises, does homework

**Two parallel courses:**
- 🏫 **Rust School** — instructor-led (Sanjay), Sessions 1–6 built. `lessons/rust-school/`. Has homework. Session 7 transcript incoming.
- 🦀 **rust-for-solana** — 15-lesson YouTube course (Trevor Sullivan + Let's Get Rusty + others). Lessons 1–4 built, Lesson 15 transcript pulled. `lessons/solana/rust-for-solana/`. No homework. YouTube URLs for Lessons 5–14 pending (user compiling Excel sheet).

**Topic overlap between the two courses:**

| Topic | Rust School | rust-for-solana |
|---|---|---|
| Data types, variables | Session 1–2 | Lesson 1 |
| Functions | Session 2 | Lesson 2 |
| Modules | Not covered | Lessons 3–4 |
| Ownership + Borrowing | Session 3 | Lessons 5–6 (pending) |
| Structs + impl | Session 5 | Lesson 7 (pending) |
| Enums + pattern matching | Session 4 | Lesson 8 (pending) |
| Error handling | Sessions 4 + 6 | Lesson 10 (pending) |

**Are they duplicate?** Topics overlap but purpose differs. Rust School is instructor-led general Rust. rust-for-solana ties every concept to Anchor/Solana — user notes (2026-05-30) the teaching feels better there. Both worth keeping — same concepts, two angles.

---

## Agent Architecture — To Revisit Later

**Do not build yet.** Capture only.

The pipeline (transcript → 5 pages) is already defined and working. The next design question is agent orchestration:
- Claude (Sonnet/Opus) — synthesis, lesson writing, Solana connections
- Hermes or Kimi (lower cost) — transcript cleaning, formatting, repetitive sections

Which steps need a frontier model? Which can go to a smaller one? That's the cost/quality tradeoff to design.

Content repurposing (article, YouTube script, Instagram) is also a pipeline output — templates exist in `templates/`. A lower LLM could handle repurposing from completed lesson pages.

---

## Roles

| Role | Responsibilities |
|---|---|
| You | Drop transcripts · study content · bring Q&A feedback · final decisions |
| Claude (Claude Code) | Read transcripts · write lesson pages · manage workspace · commit + push |
| Hermes / Kimi (future) | Transcript cleaning · formatting · lower-cost pipeline steps |

---

## Lesson Structure

**Rust School (course lesson) — 6 pages:**
`01-overview` · `02-synthesis` · `03-lesson` · `04-study-guide` · `05-homework` · `06-exercise`

**rust-for-solana (topic lesson) — 5 pages, no homework:**
`01-overview` · `02-synthesis` · `03-lesson` · `04-study-guide` · `05-exercise`

**Templates:**
- Lesson (rust-for-solana + AI): `templates/PRACTITIONER-LESSON-TEMPLATE.md`
- Lesson (Rust School): `templates/LESSON-SUMMARY-TEMPLATE.md`
- Exercise: `templates/EXERCISE-TEMPLATE.md`
- Study Guide: `templates/STUDY-GUIDE-TEMPLATE.md`
- Overview: `templates/OVERVIEW-TEMPLATE.md`
- Master guide: `templates/EDUCATION-TEMPLATE-GUIDE.md`

---

## Writing Standard

- **Reading level:** 10th grade — plain English, define every term before using it
- **Tone:** Smart friend explaining over coffee, never academic
- **Source:** Transcript is primary. No pages without a transcript.
- **Hard rule:** No transcript = no lesson.

---

## Local Dev Server

`node weblayout/server.mjs` — port 4322.
