# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## What This Is

**Buddy Tech** is a personal learning tool for a non-technical founder learning Rust and Solana. It is also a client use case for an agent pipeline — the pipeline that builds lesson content from transcripts is the real product.

**Core loop:** Drop transcript → Claude builds lesson pages → commit + push → user studies on GitHub.

**Find all docs:** `docs/DOC-INVENTORY.md`

---

## What We Are Building — In Order

**All three products live on the same site: My Rust Journey** (own repo, own domain TBD, built in `game/` for now).
Site spec: `docs/superpowers/specs/2026-06-10-my-rust-journey-site-design.md`

---

### 1. Flashcard Deck

Collectible-style cards. One Rust term per card. Flip to see definition. Grouped into 6 decks by topic.

**Design system:** `game/rust-flashcards-visual-design.md` — read before touching any UI.
**Card design reference:** `game/ChatGPT Image Jun 10, 2026, 04_27_38 PM.png`
**Proof HTML:** `docs/design/prototypes/rust-flashcards-card-proof.html`

Deck groupings (source: `lessons/solana/rust-for-solana/VOCABULARY.md`):

| Deck | Lessons | Cards |
|---|---|---|
| Data Types | Lesson 1 | 24 |
| Functions + Modules | Lessons 2 + 3 | 21 |
| Module System + Ownership | Lessons 4 + 5 | 25 |
| Structs + Enums | Lessons 6 + 7 | 15 |
| Error Handling + Traits + Generics | Lessons 9 + 10 + 11 | 21 |
| Anchor + Solana | Lesson 15 | 23 |

Lessons 8, 12, 13 (Collections, Closures, Smart Pointers) not in VOCABULARY.md yet — need YouTube sources first.

**Icons (next session):** Replace Rust gear with per-concept geometric icons in the style of `game/icons.jpg` — bold Bauhaus-style flat shapes, two-color fills (dark teal + green). One icon per card concept. Assign icons before building the full deck.

**Flashcard spec:** `docs/superpowers/specs/2026-06-10-rust-vocabulary-flashcards-prd.md`

---

### 2. Game Levels (Build a Contract)

7 concept-based levels. Each level teaches one Rust concept by building one piece of a Solana subscription contract. By Level 7 the user has a working mini Anchor program.

**Game levels spec:** `docs/superpowers/specs/2026-06-10-rust-game-levels-design.md`

Level map:

| Level | File | Concept | Gradient |
|---|---|---|---|
| 1 | `game/level-01-data-types-functions.html` | Data types + Functions | `--grad-blue` |
| 2 | `game/level-02-modules.html` | Modules | `--grad-grey` |
| 3 | `game/level-03-module-system.html` | Module system | `--grad-lime` |
| 4 | `game/level-04-ownership.html` | Ownership | `--grad-purple` |
| 5 | `game/level-05-mutable-borrow.html` | Mutable borrowing | `--grad-violet` |
| 6 | `game/level-06-reading-errors.html` | Reading compiler errors | `--grad-pink` |

Level page structure:
- Header: level number + concept name + gradient banner
- Left panel (40%): story context + mini flashcard cheat sheet (terms from VOCABULARY.md, same flip mechanic)
- Right panel (60%): starter code + "Open in Rust Playground →" link + hint (collapsed) + win condition + "Mark as done" button
- Mobile: stacks vertically in that order
- Back link top-left: `← My Rust Journey`

Progress tracking: Supabase. Table: `game_progress` (id, level int, completed bool, completed_at timestamptz).

Level 1 is already built: `game/level-01-data-types-functions.html`

**Level 1 content (for reference):**
- Story: subscriber wants to pay, contract needs to store amount/status/wallet
- Cheat sheet: `u64`, `bool`, `&str`, `fn`, `->`, return type
- Starter code: `fn is_payment_valid(amount: u8, price: u8) -> bool { amount > price }` — wrong types + wrong operator
- Win condition: compiles with u64 types and >= operator, all 3 test cases correct
- Hint: payment amounts can reach billions of lamports — which type fits?

**Level 2 content:**
- Story: payment logic works, move it to its own file
- Cheat sheet: `mod`, `pub fn`, `::`, file-backed module, `pub mod name;`
- Starter code: mod payments with private fn — calling it from main fails
- Win condition: main.rs calls payments::is_payment_valid, compiles
- Hint: two things need `pub` — the module declaration and the function

---

### 3. rust-for-solana Lesson Pages (background work)

Lessons 06–07, 09–11, 14 each need `03-lesson.md`, `04-study-guide.md`, `05-exercise.md` built from Ackee source. Lesson 05 is done — use it as the template.

Source: `lessons/solana/ackee-school/lesson-2-rust-101/` (lessons 06, 07, 09, 10, 11) and `lesson-5-dev-debug/` (lesson 14).

Lessons 08, 12, 13 — waiting on YouTube sources from user. Do not build without a transcript.

---

### 4. Rust Practice Track — New Build (next priority)

**Goal:** User cannot write Rust independently yet. Needs repetition-based exercises until syntax becomes muscle memory.

**Model:** SQL Noir (sqlnoir.com) — story gives the why, code challenge is the doing, can't progress without solving it.
- Game: sqlnoir.com — interactive exercises
- Blog/lessons: sqlnoir.com/blog — reference material that supports the game
Same split we have: game levels + practice track (doing) / lesson pages (reference when stuck).

**Two tracks, same concept practiced back to back:**

| Track | Style | Story |
|---|---|---|
| Generic | Pure Rust — fix/fill blank/write from hint/write cold | Light context, any scenario |
| Contract | Same concept, applied to the subscription payment contract | You're building a real Solana program |

**Exercise progression per concept (4 rounds):**
1. Fix broken code
2. Fill in the blank
3. Write from a hint
4. Write cold — no starter code, no hints

Don't move to next concept until Round 4 works.

**Source:** `pipeline/transcripts/solana/rust-for-solana/raw/freecodecamp-learn-rust-complete-course.txt`
Use the transcript for exercise ideas and to confirm concept order. Do NOT read the full transcript — jump by section using the TOC at the top of the file.

**Output location:** `lessons/solana/rust-for-solana/practice/`

**Does not replace existing lesson pages.** Lesson pages stay as reference. This is a separate practice track.

**Progress:**

| File | Status |
|---|---|
| `01-variables.md` | Built ✅ — user in progress, completed A1–A2 |
| `02-functions.md` | Not built yet |
| `03-ownership.md` | Not built yet |

**Next session:** Resume `lessons/solana/rust-for-solana/practice/01-variables.md` at Exercise 3 — Scope. Also read `learning-log.md` in the same folder for mistakes made so far.

---

### 5. Rust School Session 7 (when transcript arrives)

When transcript drops, build 6 pages and push to both repos (buddy-tech + rust-journey). Follow the pipeline in `AGENTS.md`.

---

## Course Structure

### Ackee School — Primary Learning Path (`lessons/solana/ackee-school/`)

The main curriculum. Five lessons teaching Rust and Solana together.

| Lesson | Topic | Status |
|---|---|---|
| 1 | Intro to Solana and Blockchain | overview + synthesis |
| 2 | Rust 101 for Solana Developers | full 5 pages |
| 3 | Programming Model I | full 5 pages |
| 4 | Programming Model II — PDAs and CPIs | full 5 pages |
| 5 | Dev and Debug Practices | full 5 pages |

### rust-for-solana — Topic Reference (`lessons/solana/rust-for-solana/`)

15-lesson topic map. Use it for depth on a specific concept. Not the curriculum.

| Lessons | Status |
|---|---|
| 01–05 | Full 5 pages each ✅ |
| 06–07, 09–11, 14 | overview + synthesis only — lesson/study guide/exercise needed |
| 08, 12, 13 | Stub pages — no YouTube source yet |
| 15 (Anchor + Solana) | Full 5 pages ✅ |

VOCABULARY.md: `lessons/solana/rust-for-solana/VOCABULARY.md` — 129 terms across all built lessons.

### Rust School (`lessons/rust-school/`)

Instructor-led sessions with Sanjay. Sessions 1–6 built. Session 7 incoming.

---

## Roles

| Role | Responsibilities |
|---|---|
| You | Drop transcripts · study content · bring feedback · final decisions |
| Claude Code | Build lesson pages · manage workspace · commit + push |
| Codex | UI components · flashcard HTML · game level HTML |

---

## Lesson Structure

**rust-for-solana / AI track — 5 pages:**
`01-overview` · `02-synthesis` · `03-lesson` · `04-study-guide` · `05-exercise`

**Rust School — 6 pages:**
`01-overview` · `02-synthesis` · `03-lesson` · `04-study-guide` · `05-homework` · `06-exercise`

Templates: `templates/` — see `EDUCATION-TEMPLATE-GUIDE.md` for which to use.

---

## Writing Standard

- **Reading level:** 10th grade — plain English, define every term before using it
- **Tone:** Smart friend explaining over coffee, never academic
- **Hard rule:** No transcript = no lesson pages. Do not generate from memory.

---

## Local Dev Server

`node weblayout/server.mjs` — port 4322.
