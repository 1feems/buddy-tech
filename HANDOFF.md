# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## START HERE NOW — Next Session

**As of Session 23 (2026-06-03): Pipeline fully wired. Coordination docs complete. Asset comms flow designed. ✅**

### What was done this session
- Session 8 (Traits and Abstractions) exercise page built and pushed to both repos
- `generate.mjs` rewritten — `--template lesson-dev` scaffolds all pages + writes to Supabase
- `watch.mjs` hardened — circuit breaker, pre-flight check, compensation on failure
- Sandy Bhaumik AI transcript cleaned → Apply Note written → Hermes queue task created
- `SOUL.md` created — cross-project agent identity and values
- `AGENTS.md` completely rewritten — cross-project, agent-agnostic coordination protocol
- `content/queue/` created — Hermes task queue with format guide
- Asset creation comms flow documented in `AGENTS.md` — three-layer model, which pages each asset reads, task file as the bridge
- `CLAUDE.md` corrected — AI track is NOT apply-only; new source rule: read first, ask what outputs the user wants

**As of Session 22 (2026-06-03): Multi-agent pipeline wired and tested.**
**As of Session 21 (2026-06-01): rust-journey public repo created.**

---

### Next session — pick up here

**Rust School pipeline going forward**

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

**Asset creation flow:** See `AGENTS.md → Asset Creation — Comms Flow`. The short version: Hermes reads Layer 2 (lesson pages) only — not the transcript. The task file in `content/queue/pending/` tells Hermes exactly which pages to read and what to produce.

---

**rust-for-solana:** Lessons 1–4 complete. Next: **Lesson 5 — Ownership Basics**. User will bring a transcript. No transcript = do not build.

**Rust School:** Next class transcript incoming. Follow the new pipeline above when it arrives.

Lesson 5+ topic order (rust-for-solana):
- Lesson 5: Ownership Basics
- Lesson 6: Borrowing + References
- Lesson 7: Structs + impl Blocks
- Lesson 8: Enums + Pattern Matching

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
- 🦀 **rust-for-solana** — 17-lesson YouTube course (Trevor Sullivan + Let's Get Rusty). Lessons 1–4 built. `lessons/solana/rust-for-solana/`. No homework. Ownership transcript TBD.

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
