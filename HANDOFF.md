# HANDOFF — Buddy Tech

> Read this first every session. Source of truth.

---

## What This Is

**Buddy Tech** is an agent-orchestrated technical communications studio that helps technical teams transform complex knowledge into educational content, documentation, and product communications.

It operates a client model. **Rust School (HerDAO)** is the founding client — live Rust for Solana sessions are the source content. **Rust Buddy** is the first product built from that content, deployed at rustbuddy.vercel.app.

**Core loop:** Drop transcript → agents build lesson pages + game content + communication assets → commit + push → live on GitHub and Vercel.

**Find all docs:** `docs/DOC-INVENTORY.md`
**System overview (for technical review):** `SYSTEM-OVERVIEW.md`

---

## UX Fixes — ✅ Done (2026-06-30)

Hero rewrites, lighter font weights, plain section labels pushed to Vercel. Live at `https://rust-bud.vercel.app`.

---

## What We Are Building — In Order

**Rust Bud is its own product.** Read `game/_docs/GAME-HANDOFF.md` for all game state, build order, and design decisions.
Entry point: `game/_docs/GAME-CONTEXT.md` → `game/_docs/GAME-HANDOFF.md` → `game/_docs/AGENT-ARCHITECTURE.md`

---

### 1. Flashcard Deck

Collectible-style cards. One Rust term per card. Flip to see definition.

**Vocabulary source:** `lessons/solana/rust-for-solana/VOCABULARY.md`
**Canonical card preview (front + back, approved):** `game/_design/card-back-preview.html`
**Live reference pages (use these — /tmp/ files don't survive reboot):**
- Flashcard landing: `https://rust-bud.vercel.app/flashcards/index.html`
- Values deck (approved design): `https://rust-bud.vercel.app/flashcards/values.html`

#### Card Design — Locked (2026-06-30)

- **Shell:** `#F2F5F7`
- **Front panel:** 232×280, lime gradient, clip-path notch shape, Rust logo centered, term only in footer (62px) — no sublabel
- **Symbol cards only:** symbol and name on one line in footer, e.g. `_ UNDERSCORE`
- **Back panel:** 232×332, pale lime gradient (`#DCF5A8 → #EDFCCB`), term title top-right (26px), sections flow from top (padding 42px top). Section labels: `#A8D92F`, 11px, weight 900.
- **5th deck color:** Yellow (`#FFFD74` range) — not Gold
- **Deck names:** single word — VALUES, TYPES, FUNCTIONS, OWNERSHIP, BORROWING
- **Template for new decks:** `game/_design/deck-template.html` — copy this, never start blank
- **Full spec:** `game/_design/rust-flashcards-visual-design.md`

#### Deck Structure — 13 decks

| # | Deck | Terms | File | Status |
|---|---|---|---|---|
| 01 | Values | 16 | `values.html` | ✅ Ready to push (staged this session) |
| 02 | Types | 15 | `types.html` | 🔲 Not built |
| 03 | Functions | 16 | `functions.html` | 🔲 Not built |
| 04 | Ownership | 15 | `ownership.html` | 🔲 Not built |
| 05 | Borrowing | 17 | `borrowing.html` | 🔲 Not built |
| 06 | Strings | 10 | `strings.html` | 🔲 Not built |
| 07 | Slices | 10 | `slices.html` | 🔲 Not built |
| 08 | Tuples | 10 | `tuples.html` | 🔲 Not built |
| 09 | Structs | 12 | `structs.html` | 🔲 Not built |
| 10 | Enums | 11 | `enums.html` | 🔲 Not built |
| 11 | Option | 10 | `option.html` | 🔲 Not built |
| 12 | Flow | 11 | `flow.html` | 🔲 Not built |
| 13 | Anchor | 22 | `anchor.html` | 🔲 Not built |

**Deck 1 terms (Values = 16):**
`let`, `mut`, Immutable, Variable, Shadowing, `_` (Underscore), Destructuring, `const`, Integer, Signed `i`, Unsigned `u`, `u64`, `u8`, Float `f`, `f64`, `as`

**Deck 2 terms (Types = 15):**
`bool`, `char`, Unit `()`, `&str`, `String`, Tuple, Array, Slice, `[u8; 32]`, `println!`, `{:?}`, Statement, Expression, `if`/`else`, Block `{}`

#### Ready to Commit + Push (next session start)

All three files were updated 2026-06-30 and need a single commit + push to go live on Vercel:

| File | What changed |
|---|---|
| `flashcards/values.html` | New file — Values deck with updated design (26px title, correct padding, _ UNDERSCORE card, hero description) |
| `flashcards/index.html` | Updated to new clip-path card design, VALUES now live linking to `values.html`, Gold color removed |
| `exercises/variables.html` | Updated — has all 6 exercises (Binding, Mutability, Scope, Shadowing, Destructuring, Contract build) |

Design files also modified (commit alongside):
- `_design/DESIGN_SYSTEM.md` — flashcard colors added
- `_design/card-back-preview.html` — all design corrections
- `_design/rust-flashcards-visual-design.md` — full rewrite with correct values
- `_design/deck-template.html` — new file, locked template for all future decks

**Old files to leave alone for now:** `flashcards/variables.html` (old deck, old design — not linked from index anymore), `flashcards/values-numbers.html` (replaced by `values.html`). Can archive later.

#### VOCABULARY.md — current term counts

| Deck | Terms | Status |
|---|---|---|
| 1 — The Basics | 31 | ✅ Full (updated 2026-06-29 — added Statement, Expression, if/else, Block) |
| 2 — Functions | 16 | ✅ Full |
| 3 — Ownership | 15 | ✅ Full |
| 4 — Borrowing | 17 | ✅ Full |
| 5 — Modules | 23 | ✅ Full |
| 6 — Structs + Enums | 26 | ✅ Full |
| 7 — Error + Traits + Generics | 23 | ✅ Full |
| 8 — Anchor + Solana | 22 | ✅ Full |

---

### 2. Game Levels (Build a Contract)

7 concept-based levels. Each level teaches one Rust concept by building one piece of a Solana subscription contract. By Level 7 the user has a working mini Anchor program.

**Game levels spec:** `docs/superpowers/specs/2026-06-10-rust-game-levels-design.md`

Level map:

| Level | File | Concept | Gradient |
|---|---|---|---|
| 1 | `game/levels/level-01-data-types-functions.html` | Data types + Functions | `--grad-blue` |
| 2 | `game/levels/level-02-modules.html` | Modules | `--grad-grey` |
| 3 | `game/levels/level-03-module-system.html` | Module system | `--grad-lime` |
| 4 | `game/levels/level-04-ownership.html` | Ownership | `--grad-purple` |
| 5 | `game/levels/level-05-mutable-borrow.html` | Mutable borrowing | `--grad-violet` |
| 6 | `game/levels/level-06-reading-errors.html` | Reading compiler errors | `--grad-pink` |

Level page structure:
- Header: level number + concept name + gradient banner
- Left panel (40%): story context + mini flashcard cheat sheet (terms from VOCABULARY.md, same flip mechanic)
- Right panel (60%): starter code + "Open in Rust Playground →" link + hint (collapsed) + win condition + "Mark as done" button
- Mobile: stacks vertically in that order
- Back link top-left: `← My Rust Journey`

Progress tracking: Supabase. Table: `game_progress` (id, level int, completed bool, completed_at timestamptz).

Level 1 is already built: `game/levels/level-01-data-types-functions.html`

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

One page per topic. SQLNoir-style layout. Four tabs: Overview · Exercises · Answers · Terms to Know.

**Full spec:** `game/_docs/EXERCISE-PAGE-DESIGN.md` — read this before building.
**Wireframe:** `game/_docs/EXERCISE-WIREFRAME.md` — approved layout for both the index page and exercise pages.
**Exercise content:** `game/exercises/` — one .md file per topic. All 14 files are built.
**Terms source:** `game/_docs/KEY-TERMS.md` — aggregate doc, one heading per topic, feeds the Terms to Know tab on every exercise page.

**Canonical template:** `game/exercises/variables.html` — all new exercise pages must copy this file exactly.

**Layout summary:**
- **Overview tab** — topic label + headline + one-sentence description + divider + Quick Reference table (2 columns: Concept / What it means)
- **Exercises tab** — sub-nav (Exercise 1 · Exercise 2 · …) with static side-by-side: exercise text left, Rust Playground iframe right. Switching exercise updates both panels.
- **Answers tab** — own full-width view. All answers listed with corrected code + why explanation.
- **Terms to Know tab** — own full-width view. Table: Term / What it means / When you use it.

**Content source:** `game/exercises/` — one `.md` file per topic. All 14 topics are built. Each file has 6 exercises (5 pure Rust + 6th contract). HTML pages use 5 (exercises 1-4 + exercise 6 from the .md).

**Status (as of 2026-06-29):**
- `game/exercises/variables.html` ✅ Built and updated — canonical template
- `game/exercises/numbers.html` ✅ Updated — Overview tab, new header, em dashes fixed, task format standardized
- `game/exercises/chars-bools.html` ✅ Updated — same
- `game/exercises/statements-expressions.html` ✅ Updated — same
- `game/exercises/index.html` 🔲 Not built — topic card grid landing page
- `game/exercises/functions.html` 🔲 Not built
- All other topic pages 🔲 Not built

**Next session — build remaining exercise pages:**
1. `game/exercises/functions.html` — copy `variables.html`, use exercises 1-4 + exercise 6 from `game/exercises/05-functions.md`
2. `game/exercises/index.html` — Rust: Exercises landing page (topic card grid)
3. Continue building remaining topic pages

**Template duplication rule (read before building any exercise page):**
1. Copy `variables.html`, rename to topic
2. Update `<title>`, header title, Overview tab content (topic, headline, desc, Quick Reference table)
3. Replace `exercises` JS array — use exercises 1-4 (pure Rust) + exercise 6 (contract) from the matching `.md` file. Skip exercise 5 — stays as bonus in the markdown only.
4. Replace Terms to Know table — matching section from `game/KEY-TERMS.md`
5. Do not touch layout, CSS, or tab/subnav JS

**Exercise file format:**
- `.md` files: 6 exercises — 5 pure Rust + 6th is the contract/Solana capstone
- HTML pages: 5 exercises — 4 pure Rust + 5th is the contract capstone (mirrors `variables.html`)
- This gives options: the `.md` is the full practice set; the HTML page is the condensed game version

**Exercise .md format rules (apply to all four files — canonical example: `01-variables.md`):**
- Task format: (1) scenario sentence naming the situation, (2) "Right now it fails because..." as its own paragraph, (3) numbered steps as direct imperative instructions. No "The code wants to:" or "The code below wants to:" bridge sentence.
- Track A, Exercises 1–4: no Solana or smart-contract context. Pure Rust scenarios only. Exercise 5 + all Track B exercises may use contract context.
- No em dashes anywhere. Use commas or rephrase.
- Verified clean: `01-variables.md`, `02-numbers.md`, `03-chars-bools.md`, `04-statements-expressions.md` (updated 2026-06-29)

**Exercise page design decisions (locked — do not re-debate):**
- 5 exercises per HTML page: 4 concept + 1 contract build
- Header: `site-header-left` (Rust Buddy / Exercises / Topic breadcrumb) + `nav-links` (Exercises | Flashcards | Resources) on the right — matches `variables.html` exactly
- 4 tabs: Overview · Exercises · Answers · Terms to Know. Exercises tab is the default active tab.
- Left panel: kicker + title + explainer + YOUR TASK label + task body + playground hint + starter code block + fix instruction + expected output
- Playground hint: "Clear the Playground on the right and paste this code to begin." — appears above every starter code block in muted small text
- Right panel: dark bar (orange dot + "Rust Playground" label) + official play.rust-lang.org iframe pre-loaded with starter code via URL encoding
- Task format: (1) scenario context sentence — what the contract/situation is about, (2) "Right now it fails because..." as its own `<p>`, (3) `<ol>` numbered steps directly — no "The code wants to:" bridge sentence. The "Your Task" label from `renderLeft` already frames the section.
- Terms to Know: no em dashes — use commas or rephrase
- No em dashes anywhere in content
- URL: `https://play.rust-lang.org/?version=stable&edition=2021&code=<encoded>` — no `mode=debug`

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
