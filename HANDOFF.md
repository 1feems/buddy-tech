# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## START HERE NOW — Next Session

**2026-06-01 — Session 21 in progress. rust-journey public repo created. Templates and pipeline updated locally but NOT yet pushed to buddy-tech.**

---

### What was done this session

| # | Task | Status | Location |
|---|---|---|---|
| 1 | Created `LESSON-RECAP-TEMPLATE.md` | ✅ Local only | `templates/` |
| 2 | Created `RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` | ✅ Local only | `templates/` |
| 3 | Created `HOMEWORK-TEMPLATE.md` | ✅ Local only | `templates/` |
| 4 | Trimmed `STUDY-GUIDE-TEMPLATE.md` — removed sections 10, 14, 15 | ✅ Local only | `templates/` |
| 5 | Updated `PIPELINE.md` — new Rust School page set and templates | ✅ Local only | `pipeline/` |
| 6 | Created public repo `1feems/rust-journey` | ✅ Pushed | `https://github.com/1feems/rust-journey` |
| 7 | Built rust-journey: all 6 sessions (overview, lesson recap, study guide, homework, vocabulary) | ✅ Pushed | `rust-journey/` |

---

### Next session — pick up here

**Step 1 — Push buddy-tech changes**

The following files were updated locally this session but not pushed:
- `templates/LESSON-RECAP-TEMPLATE.md`
- `templates/RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md`
- `templates/HOMEWORK-TEMPLATE.md`
- `templates/STUDY-GUIDE-TEMPLATE.md`
- `pipeline/PIPELINE.md`

Run: `cd "/Users/feems/Desktop/buddy tech" && git add -A && git commit -m "Session 21: new templates + updated pipeline" && git push`

**Step 2 — New Rust School pipeline going forward**

When user drops a new transcript, build 4 pages and push to `rust-journey`:

| File | Template |
|---|---|
| `rust-school/lessons/session-N/01-overview.md` | `OVERVIEW-TEMPLATE.md` |
| `rust-school/lessons/session-N/02-lesson-recap.md` | `LESSON-RECAP-TEMPLATE.md` |
| `rust-school/lessons/session-N/03-study-guide.md` | `RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` |
| `rust-school/homework/session-N/homework.md` | `HOMEWORK-TEMPLATE.md` |

Then update `rust-journey/rust-school/README.md` to add the new session link.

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
