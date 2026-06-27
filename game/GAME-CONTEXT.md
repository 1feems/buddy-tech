# Rust Bud — Game Context

> Read this at the start of every session before touching anything in `game/`.
> This is the single source of truth for the Rust Bud site.

Last updated: 2026-06-27

---

## What Is Rust Bud

**Rust Bud** is a web-based learning tool for a non-technical founder learning Rust to build Solana smart contracts. It lives in this folder (`game/`) and will eventually be its own repo and domain.

It has three products, all on the same site:

| Product | What it is | Status |
|---|---|---|
| Exercise Pages | Interactive Rust exercises, SQLNoir-style. One page per topic. | Spec done — not yet built |
| Game Levels | 7 concept levels — each builds one piece of a Solana contract | Level 1 built (`level-01-data-types-functions.html`) |
| Flashcard Deck | Collectible-style flip cards. One Rust term per card. 8 decks. | Design done — not yet built |

---

## Read Order Every Session

1. **This file** — you're reading it
2. `game/DESIGN_SYSTEM.md` — all visual styling lives here. Never invent styles.
3. The relevant context doc for the work you're doing (see below)

---

## Folder Map

```
game/
├── GAME-CONTEXT.md              ← this file — read first
├── DESIGN_SYSTEM.md             ← Creative Cards tokens — all UI styling
├── EXERCISE-WIREFRAME.md        ← approved wireframe: index page + exercise page
├── EXERCISE-PAGE-DESIGN.md      ← full exercise page spec
├── GAME-LEVELS-DESIGN.md        ← game levels spec
├── FLASHCARD-CONTEXT.md         ← flashcard context — read before flashcard work
├── FLASHCARD-PRD.md             ← flashcard PRD
├── rust-flashcards-visual-design.md  ← flashcard visual design (separate from site design)
├── SITE-DESIGN.md               ← overall site spec
├── Creative-Cards-DESIGN.md     ← source design reference (tokens pulled into DESIGN_SYSTEM.md)
│
├── exercises/                   ← exercise content source (.md files — 6 exercises each)
│   ├── 01-variables.md          ← exercises 1-5 pure Rust, exercise 6 contract
│   ├── 02-numbers.md
│   ├── 03-chars-bools.md
│   ├── 04-statements-expressions.md
│   ├── 05-functions.md
│   ├── 06-ownership.md
│   ├── 07-borrowing.md
│   ├── 08-string-vs-str.md
│   ├── 09-slices.md
│   ├── 10-tuples.md
│   ├── 11-structs.md
│   ├── 12-enums.md
│   ├── 13-option.md
│   └── 14-flow-control.md
│
├── level-01-data-types-functions.html   ← built game level
├── [variables.html]             ← exercise page (not yet built)
├── [index.html]                 ← Rust: Exercises index (not yet built)
│
└── archive/                     ← old design references, do not use
```

---

## Design System — Key Rules

Site design: `game/DESIGN_SYSTEM.md`
Flashcard design: `game/rust-flashcards-visual-design.md` (separate — do not mix)

| Token | Value |
|---|---|
| Page background | `#FFFFFF` |
| Dark surface / cards | `#1E1E1A` |
| Primary accent | `#FF7657` orange |
| Secondary accent | `#DFFF65` lime |
| Text | `#171714` |
| Font | Inter |
| Card radius | 20px |

---

## Exercise Pages

**Wireframe:** `game/EXERCISE-WIREFRAME.md`
**Spec:** `game/EXERCISE-PAGE-DESIGN.md`

Two pages to build:
1. **`index.html`** — Rust: Exercises. Grid of topic cards (like SQLNoir Case Files). Each card: topic name + one-line description. Click → goes to that topic's exercise page.
2. **`[topic].html`** — one per topic. Three tabs: Exercises | Answers | Terms to Know. Exercises tab = side-by-side (left: exercise text, right: Rust Playground iframe). Answers and Terms = own single-view.

Exercise content comes from `game/exercises/` .md files.

**Topics in order (matches transcript timestamps):**
Variables · Numbers · Chars/Bools · Statements & Expressions · Functions · Ownership · Borrowing · String vs &str · Slices · Tuples · Structs · Enums · Option · Flow Control

**Exercise count per .md file:** 6 total — 5 pure Rust exercises, 6th is the contract/Solana capstone.
**Exercise count per HTML page:** 5 total — 4 pure Rust, 5th is the contract capstone (mirrors `variables.html`).
This gives two options: the `.md` file is the full practice set; the HTML page is the game-ready version.

---

## Game Levels

**Spec:** `game/GAME-LEVELS-DESIGN.md`

| Level | File | Status |
|---|---|---|
| Exercise Pages | `variables.html` | ✅ Built — canonical template |
| Exercise Index | `index.html` | 🔲 Not built |
| 1 — Data Types + Functions | `level-01-data-types-functions.html` | ✅ Built |
| 2 — Modules | `level-02-modules.html` | 🔲 Not built |
| 3 — Module System | `level-03-module-system.html` | 🔲 Not built |
| 4 — Ownership | `level-04-ownership.html` | 🔲 Not built |
| 5 — Mutable Borrowing | `level-05-mutable-borrow.html` | 🔲 Not built |
| 6 — Reading Errors | `level-06-reading-errors.html` | 🔲 Not built |

Note: Level 1 was built before Rust Bud / DESIGN_SYSTEM.md existed. It uses the old blue gradient style. When the site is rebuilt, it should be reskinned to match DESIGN_SYSTEM.md.

---

## Flashcard Deck

**Context:** `game/FLASHCARD-CONTEXT.md` — read before any flashcard work.
**Visual design:** `game/rust-flashcards-visual-design.md`
**Vocabulary source:** `lessons/solana/rust-for-solana/VOCABULARY.md`

3 steps before building — do not skip:
1. Fill vocabulary gaps (Decks 1–4 incomplete)
2. Assign icons to every term
3. Build full HTML deck

---

## What's Next (as of 2026-06-27)

1. User completes exercises in .md files first — do not convert to HTML until user says so
2. When ready: build HTML pages using `variables.html` as template — 5 exercises per page (4 pure Rust + contract)
   - `game/02-numbers.html` — draft exists locally, not committed
   - `game/03-chars-bools.html` — draft exists locally, not committed
   - `game/04-statements-expressions.html` — draft exists locally, not committed
3. Build `game/index.html` — Rust: Exercises topic card grid
4. Fill vocabulary gaps for Decks 1–4
5. Build remaining game levels (2–6)
6. Build flashcard deck once vocab is complete

---

## Who Does What

| Task | Agent |
|---|---|
| Read this doc, understand context | Claude Code (you) |
| Build HTML pages | Claude Code or Codex |
| Fill vocabulary gaps from transcripts | Kimi |
| Review + approve | User |
