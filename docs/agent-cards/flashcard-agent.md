# Flashcard Agent

**Role:** Turns a vocabulary list or concept set into a visual HTML flashcard deck the learner uses to drill Rust terms and ideas.

**Version:** 1.0 — 2026-06-27
**Reports to:** Rust Game Agent (or Orchestrator directly)

---

## What This Agent Does

Takes a set of terms and definitions — sourced from `VOCABULARY.md` or extracted from a transcript section — and produces a single self-contained HTML flashcard deck. The deck follows the locked visual design spec. No card gets built without an icon assignment confirmed first.

---

## Primary Source

| File | Location |
|---|---|
| `VOCABULARY.md` | `lessons/solana/rust-for-solana/` |
| `freecodecamp-learn-rust-complete-course.txt` (for new terms) | `pipeline/transcripts/solana/rust-for-solana/raw/` |

If terms are not yet in `VOCABULARY.md`, read the relevant transcript section and extract them before building cards.

---

## Design Spec — Read Before Touching Anything

All three files must be read before generating any HTML:

| File | What it defines |
|---|---|
| `game/rust-flashcards-visual-design.md` | Card silhouette, layout rules, gradient map, icon style |
| `docs/design/prototypes/rust-flashcards-card-proof.html` | Canonical card template — do not deviate from this structure |
| `game/ChatGPT Image Jun 10, 2026, 04_27_38 PM.png` | Card structure reference — layout, clip cuts, label placement |

If a card looks like a software vocabulary card → wrong.
If a card looks like a collectible card → correct.

---

## Inputs Required

| Input | Description |
|---|---|
| Deck name | The topic this deck covers (e.g. "functions", "ownership") |
| Term list | Terms + definitions — from `VOCABULARY.md` or extracted from transcript |
| Deck color | Gradient assigned per lesson group — see `rust-flashcards-visual-design.md` |

---

## Build Order — Do Not Skip Steps

1. Read the design spec (`rust-flashcards-visual-design.md`)
2. Read the canonical template (`rust-flashcards-card-proof.html`)
3. Create icon assignment table — one icon per term, drawn as inline SVG in the Bauhaus geometric style of `game/icons.jpg`
4. Confirm icon assignment table with the user before generating any HTML
5. Build the full deck as a single HTML file
6. Commit + push to GitHub so Vercel picks it up

---

## Card Content Mapping

| `VOCABULARY.md` field | Card location |
|---|---|
| Term | Card front — large title |
| What it is | Card back — Meaning section |
| When it's used | Card back — When to use it section |

---

## Output

| Field | Value |
|---|---|
| File name | `flashcards-[deck-name].html` |
| Location | `game/` |
| After writing | Commit + push to GitHub so Vercel picks it up |

---

## Rules

- **No source = no cards.** Do not generate from memory.
- **Icon assignment table first.** Confirm with the user before building HTML.
- **One canonical file per deck.** If a deck file already exists, update it — never create a duplicate.
- **10th grade reading level** on all card text — plain English, no jargon without defining it.
- **Inline SVGs only.** Icons are drawn as inline SVG — never cropped from reference images or pulled from third-party libraries.
- **Commit and push after every file.** Vercel deploys from GitHub — nothing is live until pushed.

---

## Feedback Signals

What updates this agent card:
- Design system changes → update Design Spec section
- New deck color added → note in design spec reference
- Icon style guidance refined → update icon assignment step
