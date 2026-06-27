# Practice Track — Context

> Read this before touching any file in this folder. Every LLM that works here should read this first.

---

## What This Is

A repetition-based Rust practice track. The goal is muscle memory — the user cannot write Rust independently yet and needs to work through the same concepts multiple times until the syntax feels natural.

This is NOT the main curriculum. The main curriculum is the Ackee School lessons in `lessons/solana/ackee-school/`. This track sits alongside it as a doing layer — the lesson pages explain concepts, this track drills them.

The user's end goal is to **build and read Solana smart contracts** — specifically a subscription payment system where agents can interact with recurring payments (Solana Subscriptions, X402).

---

## Why Two Tracks

Generic Rust drills alone are not enough. The user needs to see every concept in both a clean sandbox AND a realistic contract context.

| Track | Style |
|---|---|
| Track A — Generic | Pure Rust. Fix broken code, fill blanks, write from hint, write cold. |
| Track B — Contract | Same concept applied to a progressive mini-contract. |

Don't move to the next concept until the user completes the write-cold exercise.

---

## How Exercises Are Built — The Process

Exercises are never invented. They are always built from a source transcript.

**Step 1 — Extract from transcript**
An LLM reads the relevant video transcript sections and extracts:
- Every code example the instructor used
- The concept or mistake each example demonstrates
- The order the instructor taught them

Output: `transcript-extract.md` in this folder.

**Step 2 — Review extracted concepts**
The user and LLM review the extract together. They confirm which examples become exercises and in what order.

**Step 3 — Build exercises following the style guide**
Exercises are written using `EXERCISE-STYLE-GUIDE.md`. Two tracks. Progressive contract story.

**Step 4 — User practices**
The user works through exercises with an LLM, explains errors, answers questions, logs everything.

**Step 5 — Update logs**
After every exercise, update `learning-log.md` (progress + mistakes) and `qa-log.md` (every question + answer).

---

## Source Transcript

All exercises come from:
`/Users/feems/Desktop/buddy tech/pipeline/transcripts/solana/rust-for-solana/raw/freecodecamp-learn-rust-complete-course.txt`

| Section | Timestamp | Status | Extract file | Exercise file |
|---|---|---|---|---|
| Variables | 00:06:19 | ✅ Concept list extracted manually (see `01-variables.md`) | — | `01-variables.md` — in progress |
| Functions | 01:24:50 | ✅ Extracted to `transcript-extract.md` | `transcript-extract.md` § Functions | `02-functions.md` — NOT BUILT |
| Ownership | 01:32:53 | ✅ Extracted to `transcript-extract.md` | `transcript-extract.md` § Ownership | `03-ownership.md` — NOT BUILT |
| Borrowing | 02:24:06 | ✅ Extracted to `transcript-extract.md` | `transcript-extract.md` § Borrowing | `03-ownership.md` — NOT BUILT (combined) |

Sections skipped for now (not blocking contract progress):
- 00:27:07 Numbers & Binary System
- 01:09:51 Chars, Bools & Unit Types
- 01:17:55 Statements & Expressions

---

## Files in This Folder

| File | Purpose | Status |
|---|---|---|
| `PRACTICE-CONTEXT.md` | This file — read first. What's done, what's pending, file map. | ✅ Current |
| `EXERCISE-STYLE-GUIDE.md` | EXACT format every exercise must follow. Rules, instruction types, checklist. | ⚠️ Needs update — new scenario format not yet reflected |
| `learner-profile.md` | Who the learner is, how they learn best, known confusion points, what to avoid. | ⚠️ Needs update from session 2026-06-12 learnings |
| `transcript-extract.md` | Extract from Functions + Ownership + Borrowing sections. Concepts, code examples, teaching order. | ✅ Ready for review |
| `exercises/01-variables-v2.md` | Variables exercises — reformatted to new structure. User actively working through this. | 🔄 In progress — user on A8 Destructuring |
| `exercises/01-functions.md` | Functions exercises — built. | ✅ Built — not yet practiced |
| `exercises/02-ownership.md` | Ownership exercises — built. | ✅ Built — not yet practiced |
| `learning-log.md` | Progress tracker + mistakes made during practice. | ✅ Updated this session |
| `qa-log.md` | Every question asked + answer given during practice. Source material for game level design. | ⚠️ Not updated this session — needs catch-up |

---

## Status Overview

| Task | Status | Notes |
|---|---|---|
| Variables transcript reviewed | ✅ | Extracted manually during v1 writing |
| Functions/Ownership/Borrowing transcript extracted | ✅ | Saved to `transcript-extract.md` |
| Concept list approved by user | ✅ | User approved Functions (5 concepts), Ownership (12 concepts), Borrowing (10 concepts) |
| Exercise style guide written | ✅ | Saved to `EXERCISE-STYLE-GUIDE.md` — needs update for new format |
| Variables exercises v2 | 🔄 In progress | `exercises/01-variables-v2.md` — user on A10 Write Cold, paused mid-exercise. A1-A9 complete. Resume at A10. |
| Functions exercises | ✅ Built | `exercises/01-functions.md` — not yet practiced |
| Ownership exercises | ✅ Built | `exercises/02-ownership.md` — not yet practiced |
| Exercise format redesign | 🔄 Validating | New format: scenario + broken code + expected output. No numbered steps. Real-life scenarios first, blockchain after. Finish variables then update all files. |
| Three new docs to build | 🚫 Pending | Learning log redesign (structured data), Exercise build guide, Learner guide — beginner non-technical. Build after variables complete. |

---

## Style Guide Key Rules (Summary)

**Current validated format (session 2026-06-12):**

1. Real-life scenario sentence — what's happening (subscription, payment, pricing — not blockchain first)
2. One line stating what's broken
3. Broken code to fix
4. Expected output

No numbered task steps. No "Your Task" header. Scenario gives the why, code gives the what. Connect to blockchain/Solana only after the concept lands in plain context.

**Old 7-part format** (in `EXERCISE-STYLE-GUIDE.md`) is superseded by the above for practice sessions. Style guide needs updating.

Track B is a **progressive mini-contract** (subscription payment system) that grows across exercises. Track B is the same fix as Track A — just in contract clothes.

10th grade plain English. Define every term before using it. Goal before code, always.

---

## How This Feeds the Game

This is the most important thing to understand about this folder.

Every mistake the user makes here is data. The `learning-log.md` and `qa-log.md` files are not just records — they are the source material for game level design.

- A logged mistake (e.g. confusing `:` with `=`) becomes the broken starter code in a game level
- A logged Q&A explanation becomes the hint text or the cheat sheet entry
- The concept order here matches the game level order

When building or updating game levels, always read `learning-log.md` and `qa-log.md` first.

---

## Hard Rules

- No transcript = no exercises. Never invent content.
- Always read `EXERCISE-STYLE-GUIDE.md` before writing an exercise.
- Always read `learner-profile.md` before writing or reviewing.
- Always read `learning-log.md` + `qa-log.md` before starting a practice session.
- Always log Q&A to `qa-log.md` in the moment — not at the end.
- Every exercise gets a Track A + Track B pair.
- Track B is a progressive contract story, not isolated scenarios.
- 10th grade plain English. Define every term before using it.
