# My Rust Journey — Site Design Spec

Date: 2026-06-10
Status: Approved — ready for implementation plan

---

## What This Is

A standalone website — not inside buddy-tech, not inside rust-journey docs. Its own product. A simple home for Rust and Solana learning tools built for this project.

Think sqlnoir.com: a focused site where you go to practice, not to read.

---

## Site Structure

Three pages. Nothing else.

```
/               Home — two product boxes
/flashcards     Flashcard deck (Codex building)
/levels         Interactive game levels (build a Solana contract)
```

No blog. No marketing. No nav bar. No footer links. Just the tools.

---

## Home Page

Warm grey canvas (`--color-page-bg: #F1EFEA`). Compact title block at top. Two large product cards below. Nothing else.

```
My Rust Journey

┌──────────────────────────┐   ┌──────────────────────────┐
│                          │   │                          │
│  [card gradient panel]   │   │  [card gradient panel]   │
│         icon             │   │         icon             │
│                          │   │                          │
│  FLASHCARDS              │   │  BUILD A CONTRACT        │
│  Study Rust vocabulary   │   │  7 levels. One contract. │
│  one term at a time.     │   │  Real Rust code.         │
│                          │   │                          │
└──────────────────────────┘   └──────────────────────────┘
```

Each box uses the flashcard card component — same clip-path, same gradient, same white footer strip, same typography. The two boxes ARE big versions of the flashcard card.

| Box | Gradient | Icon | Term / Title | Description |
|---|---|---|---|---|
| Flashcards | `--grad-blue` | Card/deck icon | FLASHCARDS | Study Rust vocabulary one term at a time. |
| Game Levels | `--grad-purple` | Contract/code icon | BUILD A CONTRACT | 7 levels. One subscription contract. Real Rust code. |

Clicking a box navigates to that product's page. The whole card is the link.

On mobile: boxes stack vertically, full width, max `300px` centered.

---

## Navigation Model

No persistent nav bar. Navigation is handled by the content itself.

- **Home → product:** click a box
- **Product → home:** small back link top-left of each product page. Text only: `← My Rust Journey`. No button, no bar.
- **Between products:** no direct links — go back to home first. Keeps it simple.

---

## Visual Design

All tokens from `game/rust-flashcards-visual-design.md`. No new styles.

| Element | Spec |
|---|---|
| Page background | `--color-page-bg` (`#F1EFEA`) |
| Font | `--font-ui` (Space Grotesk, Satoshi, Inter fallback) |
| Product cards | Exact flashcard card component — same dimensions, same clip, same flip replaced by navigate on click |
| Title block | Compact — matches flashcard page header style. No hero. |

The home page should look and feel like an extension of the flashcard deck page — same family, same canvas, same cards.

---

## Hosting

Own repo, separate from buddy-tech and rust-journey.

| Option | Right for V1? |
|---|---|
| GitHub Pages | ✅ Free, simple, no server needed |
| Netlify | ✅ Also good — slightly easier custom domain |
| Vercel | Overkill until this becomes a Next.js app |

No server needed in V1. All Supabase calls are client-side. Static HTML files.

Domain: TBD — set when site is ready to launch.

---

## What Gets Built Per Page

| Page | Spec |
|---|---|
| Home | This document |
| `/flashcards` | `docs/superpowers/specs/2026-06-10-rust-vocabulary-flashcards-prd.md` + `game/rust-flashcards-visual-design.md` |
| `/levels` | `docs/superpowers/specs/2026-06-10-rust-game-levels-design.md` |

Each page is built from its own spec. This document only defines the home page and the shared navigation model.

---

## Success Criteria

- Home page shows two product cards, nothing else
- Clicking a card navigates to the right page
- Design is indistinguishable from the flashcard deck — same product family
- Works on mobile
- Can add a third product box later with no redesign
