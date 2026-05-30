# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## START HERE NOW — Next Session

**2026-05-30 — Session 20 complete. rust-for-solana Lessons 1–4 fully built and pushed to GitHub.**

**What was completed this session:**

| # | Task | Artifact |
|---|---|---|
| 1 | Built all 5 pages for rust-for-solana Lesson 4 (Full Module System) from Let's Get Rusty transcript | `lessons/rust-for-solana/lesson-4/` |
| 2 | Updated `lessons/rust-for-solana/README.md` — Lesson 4 linked | `README.md` |
| 3 | Committed and pushed all changes to GitHub | `git push` — main branch |
| 4 | Trimmed HANDOFF and fixed pipeline template table | `HANDOFF.md`, `pipeline/PIPELINE.md` |

**Next session — start here:**

**rust-for-solana:** Lessons 1–4 complete. Next: **Lesson 5 — Ownership Basics**.
User will bring an ownership transcript — any source that covers it well. Drop it in `pipeline/transcripts/rust-solana/` and build from it. No transcript = do not build.

**Rust School:** User has class today (2026-05-30) — transcript for the next session coming after. Wait for it. Do not build without the transcript.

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
- 🦀 **rust-for-solana** — 17-lesson YouTube course (Trevor Sullivan + Let's Get Rusty). Lessons 1–4 built. `lessons/rust-for-solana/`. No homework. Ownership transcript TBD.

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
