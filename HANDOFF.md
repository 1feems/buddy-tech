# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## What This Is

**Buddy Tech** is a personal learning tool for a non-technical founder learning Rust and Solana. It is also a client use case for an agent pipeline — the pipeline that builds lesson content from transcripts is the real product.

**Core loop:** Drop transcript → Claude builds lesson pages → commit + push → user studies on GitHub.

**Find all docs:** `docs/DOC-INVENTORY.md`

---

## What We Are Building — In Order

**All three products live on the same site: Rust Bud** (own repo, own domain TBD, built in `game/` for now).
Site name: **Rust Bud** (previously called "My Rust Journey" — fully renamed 2026-06-26).
Site context doc: `game/GAME-CONTEXT.md` — read this every session before touching anything in `game/`.
Site design system: `game/DESIGN_SYSTEM.md` — Creative Cards tokens. All UI follows this. Do not invent styles.
Site spec: `game/SITE-DESIGN.md`

---

### 1. Flashcard Deck

Collectible-style cards. One Rust term per card. Flip to see definition. Grouped into 8 decks by topic.

**Context doc:** `game/FLASHCARD-CONTEXT.md` — read this first every session before touching flashcard work.
**Design system:** `game/rust-flashcards-visual-design.md` — read before touching any UI.
**Vocabulary source:** `lessons/solana/rust-for-solana/VOCABULARY.md` — 8 decks, term counts, pending gaps.
**Card design reference:** `game/ChatGPT Image Jun 10, 2026, 04_27_38 PM.png`
**Proof HTML:** `docs/design/prototypes/rust-flashcards-card-proof.html`
**Flashcard spec:** `docs/superpowers/specs/2026-06-10-rust-vocabulary-flashcards-prd.md`

**3 steps before building the full deck — do not skip:**
1. Fill vocabulary gaps (Decks 1–4 incomplete — waiting on Kimi transcript extract)
2. Assign icons to every term
3. Codex builds the full HTML deck

**Current status:** Step 1 unblocked. The "waiting on Kimi" note was stale — `practice/transcript-extract.md` already has Ownership (12 concepts) and Borrowing (10 concepts) fully extracted. Decks 3 and 4 can be filled from that file now.

**Flashcard gap summary (cross-referenced with Rust School study guides 2026-06-24):**

| Deck | Terms now | Gap | Source to fill from |
|---|---|---|---|
| 1 — Basics | 23 | ~4 (shadowing, `_`, statement vs expression, destructuring) | Session 2 has shadowing. Rest need transcript. |
| 2 — Functions | 10 | 10–15 | Session 2 has basics. Scope, implicit return, unit return need transcript. |
| 3 — Ownership | 5 | 15+ | `transcript-extract.md` § Ownership — ready to pull |
| 4 — Borrowing | 4 | 15+ | `transcript-extract.md` § Borrowing — ready to pull |
| 5 — Modules | 23 | ✅ Full | — |
| 6 — Structs + Enums | 13 | 7–12 | Sessions 4 + 5 cover this fully |
| 7 — Errors + Traits + Generics | 18 | 2–7 | Sessions 6 + 8 cover this fully |
| 8 — Anchor + Solana | 22 | ✅ Full | — |

**Future task — New vocabulary decks (not started):**
The new transcript extracts (sections 6–10: Tuples, Slices, Structs, Enums, Option, Flow Control) can feed new flashcard decks beyond the current 8. These don't exist in VOCABULARY.md yet. When ready: read each transcript section, extract terms in the same 3-column format (Term | What it is | When it's used), and add as new decks at the bottom of VOCABULARY.md. Target 20–25 terms per deck.

**Next Kimi task — Fill vocabulary gaps (completed 2026-06-24):**
Read `VOCABULARY.md` first to see what each deck has and what's marked ⚠️ Pending. Then pull terms from the sources below and add them to the matching deck. Format must match exactly — three columns: `Term | What it is | When it's used`. Target 20–25 terms per deck.

| Deck | Pull from |
|---|---|
| 1 — Basics | Shadowing, `const`, loops, `break` from `lessons/rust-school/session-2/04-study-guide.md` § Terms To Know. Tuples, destructuring, `_` from `transcript-extract.md` § Section 6 (Tuples) and § Section 10 (Flow Control). |
| 2 — Functions | Scope, implicit return, unit return `()`, `loop`, nested functions from `transcript-extract.md` § Section 1 (Functions). Extra terms from `lessons/rust-school/session-2/04-study-guide.md`. |
| 3 — Ownership | All 12 concepts from `transcript-extract.md` § Section 2 (Ownership). |
| 4 — Borrowing | All 10 concepts from `transcript-extract.md` § Section 3 (Borrowing). String vs &str terms from § Section 4. Slice terms from § Section 5. |
| 6 — Structs + Enums | `lessons/rust-school/session-4/04-study-guide.md` § Terms To Know (Vec, HashMap, Some, None, Ok, Err). `lessons/rust-school/session-5/04-study-guide.md` § Terms To Know (Method, dot notation, &self, &mut self, associated function, #[derive(Debug)]). Also pull Struct and Enum concepts from `transcript-extract.md` § Sections 7 + 8. |
| 7 — Errors + Traits + Generics | `lessons/rust-school/session-6/04-study-guide.md` § Terms To Know (recoverable error, unrecoverable error, error propagation, custom error enum, thiserror). `lessons/rust-school/session-8/02-synthesis.md` § Key Terms (static dispatch, dynamic dispatch, Box, V-table, impl Trait for Struct). |

Do NOT touch Decks 5 or 8 — they are already full.

**Card proof HTML exists** — `docs/design/prototypes/rust-flashcards-card-proof.html` — working flip mechanic, correct silhouette, correct gradients. Needs visual review against `game/card ex.png` before moving to full deck. Session handoff: `docs/superpowers/handoffs/2026-06-10-rust-flashcards-handoff.md`.

**Do not touch flashcard code until vocabulary gaps are filled.**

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

### 3. Rust Exercise Pages — Interactive Build (new)

One page per topic. SQLNoir-style layout. Three tabs: Exercises · Answers · Terms to Know.

**Full spec:** `game/EXERCISE-PAGE-DESIGN.md` — read this before building.
**Wireframe:** `game/EXERCISE-WIREFRAME.md` — approved layout for both the index page and exercise pages.
**Exercise content:** `game/exercises/` — one .md file per topic. All 11 files are built.
**Terms source:** `game/KEY-TERMS.md` — aggregate doc, one heading per topic, feeds the Terms to Know tab on every exercise page.

**Layout summary:**
- **Exercises tab** — sub-nav (Exercise 1 · Exercise 2 · …) with static side-by-side: exercise text left, code + playground link right. Switching exercise updates both panels.
- **Answers tab** — own full-width view. All 10 answers listed with corrected code + why explanation.
- **Terms to Know tab** — own full-width view. Table pulled from `game/KEY-TERMS.md` matching section.

**Content source:** `game/exercises/` — one `.md` file per topic. All 14 topics are built. Each file has 6 exercises (5 pure Rust + 6th contract). HTML pages use 5 (exercises 1-4 + exercise 6 from the .md).

**Playground:** Cannot embed — Rust Playground blocks iframes. Instead: styled code block showing starter code + "Open in Rust Playground →" button that pre-loads code via `?code=URL_ENCODED` URL param.

**Status (as of 2026-06-27):**
- `game/variables.html` ✅ Built — canonical template for all exercise pages
- `game/02-numbers.html` — draft exists locally, waiting for user to finish .md exercises
- `game/03-chars-bools.html` — draft exists locally, waiting for user to finish .md exercises
- `game/04-statements-expressions.html` — draft exists locally, waiting for user to finish .md exercises
- `game/index.html` 🔲 Not built — landing page with topic card grid
- `game/functions.html` 🔲 Not built
- All other topic pages 🔲 Not built

**Next session — when user finishes .md exercises:**
1. Verify/update the 3 draft HTML pages (numbers, chars-bools, statements-expressions) using exercises 1-4 + exercise 6 from each .md
2. `game/functions.html` — duplicate `variables.html`, use exercises 1-4 + exercise 6 from `game/exercises/05-functions.md`
3. `game/index.html` — Rust: Exercises landing page (topic card grid)

**Template duplication rule (read before building any exercise page):**
1. Copy `variables.html`, rename to topic
2. Update `<title>` and header title to `Rust: [Topic]`
3. Replace `exercises` JS array — use exercises 1-4 (pure Rust) + exercise 6 (contract) from the matching `.md` file. Skip exercise 5 from the .md — it stays as bonus practice in the markdown only.
4. Replace Terms table — matching section from `game/KEY-TERMS.md`
5. Do not touch layout, CSS, or tab/subnav JS

**Exercise file format:**
- `.md` files: 6 exercises — 5 pure Rust + 6th is the contract/Solana capstone
- HTML pages: 5 exercises — 4 pure Rust + 5th is the contract capstone (mirrors `variables.html`)
- This gives options: the `.md` is the full practice set; the HTML page is the condensed game version

**Exercise page design decisions (locked — do not re-debate):**
- 5 exercises per HTML page: 4 concept + 1 contract build
- Left panel: kicker + title + explainer + YOUR TASK + starter code block + fix instruction + expected output
- Right panel: dark bar (orange dot + "Rust Playground" label) + official play.rust-lang.org iframe
- URL: `https://play.rust-lang.org/?version=stable&edition=2021&code=<encoded>` — no `mode=debug`
- No em dashes anywhere in content

---

### 4. rust-for-solana Lesson Pages (background work)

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

**Context doc:** `lessons/solana/rust-for-solana/practice/PRACTICE-CONTEXT.md` — read this first every session before touching practice work.

**Source:** `pipeline/transcripts/solana/rust-for-solana/raw/freecodecamp-learn-rust-complete-course.txt`
Use the transcript for exercise ideas and to confirm concept order. Do NOT read the full transcript — jump by section using the TOC at the top of the file.

**Output location:** `game/exercises/`

**Does not replace existing lesson pages.** Lesson pages stay as reference. This is a separate practice track.

**Progress:**

| File | Location | Status |
|---|---|---|
| `01-variables-v2.md` | `practice/` | Built — needs moving to `exercises/` and renaming `01-variables.md` |
| `01-functions.md` | `practice/exercises/` | ✅ Done |
| `02-ownership.md` | `practice/exercises/` | ✅ Done |
| `03-borrowing.md` | `practice/exercises/` | ✅ Done — 8 exercises Track A + Track B |

**Topics planned (4 total):** Variables, Functions, Ownership, Borrowing. All exercise files now built. User still needs to practice Functions, Ownership, and Borrowing.

**Transcript extract status:** `practice/transcript-extract.md` already has Functions, Ownership, and Borrowing extracted. The "waiting on Kimi" note below was stale — the extract exists and was complete.

**Transcript extract — COMPLETE (2026-06-24):** All 10 sections extracted and saved to `practice/transcript-extract.md`. Sections 1–3 (Functions, Ownership, Borrowing) were already done. Sections 4–10 (String vs &str, Slices, Tuples, Structs, Enums, Option, Flow Control) added by Kimi.

**Exercise files built (all in `game/exercises/`):**

| File | Topic | Status |
|---|---|---|
| `01-variables.md` | Variables | ✅ Built |
| `02-numbers.md` | Numbers & Binary System | ✅ Built — user doing exercises |
| `03-chars-bools.md` | Chars, Bools & Unit Types | ✅ Built — user doing exercises |
| `04-statements-expressions.md` | Statements & Expressions | ✅ Built — user doing exercises |
| `05-functions.md` | Functions | ✅ Built |
| `06-ownership.md` | Ownership | ✅ Built |
| `07-borrowing.md` | Borrowing | ✅ Built |
| `08-string-vs-str.md` | String vs &str | ✅ Built |
| `09-slices.md` | Slices | ✅ Built |
| `10-tuples.md` | Tuples | ✅ Built |
| `11-structs.md` | Structs | ✅ Built |
| `12-enums.md` | Enums | ✅ Built |
| `13-option.md` | Option Enum | ✅ Built |
| `14-flow-control.md` | Flow Control | ✅ Built |

**Next Kimi task — Build exercises (sections 4–10):**

Read these files first, in this exact order:

1. `lessons/solana/rust-for-solana/practice/learner-profile.md` — who the learner is and what confuses them
2. `lessons/solana/rust-for-solana/practice/learning-log.md` — every mistake made so far; use this to write better common-mistake callouts
3. `lessons/solana/rust-for-solana/practice/qa-log.md` — every question asked and the explanation that worked; use this to write better concept explanations
4. `lessons/solana/rust-for-solana/practice/EXERCISE-STYLE-GUIDE.md` — the exact format every exercise must follow; follow it exactly
5. `lessons/solana/rust-for-solana/practice/transcript-extract.md` — all your source material; concepts come ONLY from here, never invented

Then read one of these finished exercise files as a format example before writing anything:
- `lessons/solana/rust-for-solana/practice/exercises/03-borrowing.md` (most recent)
- `lessons/solana/rust-for-solana/practice/exercises/02-ownership.md`

Build one file per section. Save to `lessons/solana/rust-for-solana/practice/exercises/`:

| File to create | Source section in transcript-extract.md |
|---|---|
| `04-string-vs-str.md` | Section 4: String vs. &str |
| `05-slices.md` | Section 5: Slices & Arrays |
| `06-tuples.md` | Section 6: Tuples |
| `07-structs.md` | Section 7: Structs |
| `08-enums.md` | Section 8: Enums |
| `09-option.md` | Section 9: The "Option" Enum |
| `10-flow-control.md` | Section 10: Flow Control |

Rules:
- Each file: Track A (generic Rust) + Track B (same subscription payment contract growing across files)
- Concepts sourced ONLY from the matching transcript section — no invented content
- Learning log + QA log mistakes must inform the common-mistake callouts in Part 6 of each exercise
- 10th grade plain English — define every term before it appears in code

**User is currently on:** `01-variables-v2.md` Exercise A10 — Write Cold. Paused for lunch. Session date: 2026-06-12.

**A10 progress:** Started but not complete. Got the structure right — `let wallet` and `let mut lamports`. Two issues: missing quotes on `"ABC123"` and hasn't written the doubling line yet. Resume from here.

**Exercise to add when updating files — A8 Destructuring Track B:**
Use the Solana subscription version: plan price + fee bundled as `(1_000_000u64, 50_000u64)`, unpack into `plan` and `fee`, print both. Connects directly to bounty work.

**Exercise format feedback (do not reformat files yet — validate during sessions first):**
Current format uses a numbered "Your Task" list. User learns better from a scenario description instead — no steps, just: what's happening, broken code to fix, expected output. Example: "A user is upgrading from basic to pro. Fix the code so it prints the right plan." Keep it as a to-do until user finishes variables and confirms the format works.

**Scenario style feedback:** Abstract variable names (x, y) make concepts harder to grasp. Use real-life scenarios first — subscriptions, payments, pricing — then connect to blockchain/Solana after. Example: "A payment amount gets set, then locked in as the final charge" landed immediately where `let x = x` did not.

**Three docs to build after variables exercises are done:**
1. **Learning log redesign** — restructure as machine-readable data (concept, mistake type, attempts, what failed verbatim, what worked) so Hermes can spot patterns across learners and optimize game content
2. **Exercise build guide** — style guide + template for writing exercises in the scenario format (no numbered steps, real-life scenario, broken code, expected output). Replace current EXERCISE-STYLE-GUIDE.md or update it.
3. **Learner guide — beginner (non-technical)** — profile doc for absolute beginner learners. Use current session data to define the profile: reads top-to-bottom tracing not natural yet, abstract variables confuse, real-life scenarios land, needs syntax explained before logic. Include progress measurement criteria.

---

### 5. Superteam Canada Bounty — Solana Subscriptions Demo

**Deadline:** 2026-06-21

Build a working TypeScript demo of Solana Native Subscriptions & Allowances. Run on Solana Playground (beta.solpg.io). Public GitHub repo + README.

**Bounty folder:** `lessons/solana/rust-for-solana/practice/bounty/`
- Source material, exercise brief, and 9 exercises already built
- Waiting on `RESEARCH.md` from Kimi (consumer profile + use case direction)
- Use case focus: semi-autonomous payment management, consumer-facing, usable today

**Get to this after finishing the variables exercises.**

---

### 6. Rust School Session 7 (when transcript arrives)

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
