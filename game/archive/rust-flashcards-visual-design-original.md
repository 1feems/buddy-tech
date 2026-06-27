# Rust Flashcards — UI Design Document

Date: 2026-06-10  
Status: Draft — updated for Codex implementation

## 1. Overview

| Field | Value |
|---|---|
| Product name | Rust Flashcards |
| Purpose | Help learners study Rust vocabulary by flipping collectible cards. |
| Target audience | Non-technical and early technical Rust learners. |
| Primary reference | `game/layout1.jpg` |
| Card reference | `game/design 1.webp` |
| Approved mockup reference | `game/card ex.png` |
| Icon style reference | `game/favicons.png` |
| Extra vocabulary source | `lessons/solana/rust-for-solana/VOCABULARY.md` |

Design principles:
- The page is the deck.
- Show cards first, not marketing.
- One Rust term per card.
- Front is collectible and minimal.
- Back is plain English and practical.
- Use `layout1.jpg` only for card placement on the page.
- Use `design 1.webp` as the literal card design reference.
- Do not redesign the card into a square dashboard tile.
- Do not place the Rust term in the center as text-only.
- The front should follow this mapping:
  - `2024` in the reference becomes `Rust`.
  - The 3D object becomes a Rust-related icon.
  - `ZEUS` becomes the Rust term.
  - The stats section is removed.

Do not create:
- hero section
- nav
- CTA buttons
- product metrics
- feature sections
- dashboard layout
- filter buttons
- search
- large marketing footer blocks

The page can have a small page title only if needed, but the card grid must remain the focus.

---

## 2. Brand Identity

| Item | Direction |
|---|---|
| Brand voice | Clear, calm, practical, beginner-friendly. |
| Brand values | Plain English, source-based learning, useful practice. |
| Logo usage | No logo in the page header for V1. |
| Page label | Compact title block like `game/card ex.png`. No large hero. |

Card identity:
- Each front card uses `Rust` as the small top-left label, exactly where `2024` appears in `design 1.webp`.
- `Rust` sits on the white shell/tab area outside the clipped gradient panel, not inside the color panel.
- The Rust term appears once in the white footer strip, exactly where `ZEUS` appears in the reference.
- The center colored panel contains one simple Rust/developer-style icon, replacing the original 3D object.
- The card should feel like a collectible card, not a SaaS dashboard card.

Do not:
- center the Rust term inside the colored panel.
- make the cards square.
- make the colored panel fill the whole card.
- remove the white footer strip.
- add stats, metadata, progress bars, or graph marks.

---

## 3. Color System

### Primary Colors

| Token | Hex | Use |
|---|---|---|
| `--color-page-bg` | `#F1EFEA` | Warm light grey page background |
| `--color-card-shell` | `#FFFFFF` | Outer card body |
| `--color-card-back` | `#FFFDF8` | Back card base |
| `--color-ink` | `#0B0D12` | Primary text |
| `--color-muted` | `#4B5563` | Secondary text |
| `--color-rule` | `rgba(11, 13, 18, 0.16)` | Back-card dividers |
| `--color-focus` | `#111111` | Keyboard focus ring |

### Gradient Card Colors

The card reference uses subtle matte gradients, not flat fills.

Use gradients that feel like premium printed collectible cards:
- soft
- low-to-medium saturation
- 5–15% hue shift
- 10–20% lightness shift
- no neon
- no glass
- no mesh gradients
- no high-contrast AI gradients

The gradient must be visibly gradient, not almost-flat color.

| Token | CSS Gradient | Use |
|---|---|---|
| `--grad-purple` | `linear-gradient(135deg, #6F62DF 0%, #8378EA 32%, #9F90F0 64%, #C1B3FB 100%)` | Ownership / Memory |
| `--grad-gold` | `linear-gradient(135deg, #D99700 0%, #EDB51F 34%, #F3C84F 68%, #FFDF86 100%)` | Collections |
| `--grad-pink` | `linear-gradient(135deg, #DE4775 0%, #EA6689 34%, #F0868A 68%, #F6A56F 100%)` | Error handling |
| `--grad-lime` | `linear-gradient(135deg, #A8D92F 0%, #C5E94E 34%, #DAF06F 68%, #EFF8A7 100%)` | Traits / Behaviour |
| `--grad-violet` | `linear-gradient(135deg, #8739AA 0%, #A64FC0 34%, #BF6BD1 68%, #DA91E4 100%)` | Advanced concepts |
| `--grad-cyan` | `linear-gradient(135deg, #14A6C8 0%, #35BFDA 34%, #6BD5E6 68%, #A8EDF0 100%)` | Grouped values / utility |
| `--grad-blue` | `linear-gradient(135deg, #3F78E0 0%, #6095EB 34%, #84B1F2 68%, #B3D4FB 100%)` | Types |

### Color Rules

- Page background should be warm light grey, not dark navy.
- Do not inherit the background from `layout1.jpg`.
- Do not use flat fills.
- Do not use saturated startup-style gradients.
- Rotate gradients across the grid by category.
- Gradient applies only to the clipped color panel, never the full card shell or footer.
- The footer/title strip stays white.
- Do not use grey card fronts.
- Text is black or near-black on the card footer.
- Icons should be white or off-white inside the colored panel.

Avoid:
- neon palettes
- rainbow gradients
- purple-blue AI gradients
- glass effects
- glow effects
- full-color solid blocks
- dark blue page background

---

## 4. Typography

### Font Families

Preferred:

```css
font-family: "Space Grotesk", "Satoshi", "Neue Montreal", Inter, system-ui, sans-serif;
```

Fallback:

```css
font-family: Inter, system-ui, sans-serif;
```

The visual style should feel close to the reference:
- bold condensed-feeling title hierarchy
- clean sans-serif text
- small upper-left label
- strong footer title

### Type Scale

| Style | Size | Weight | Line Height | Letter Spacing | Use |
|---|---:|---:|---:|---:|---|
| Card label | `9px` | `700` | `1` | `0` | `Rust` label in top-left white tab |
| Front term short | `26px` | `900` | `0.95` | `-0.02em` | Term where `ZEUS` appears |
| Front term long | `20px` | `900` | `1` | `-0.02em` | Long terms where `ZEUS` appears |
| Back title | `26px` | `900` | `0.95` | `-0.02em` | Term on back |
| Section label | `9px` | `800` | `1` | `0.02em` | Meaning / When / Example |
| Back body | `11px` | `500` | `1.35` | `0` | Explanation text |
| Code | `10px` | `500` | `1.35` | `0` | Back code example |

Typography rules:
- Front term is uppercase.
- Back title is uppercase.
- Do not place the term in the colored panel on the front.
- Do not use thin gray body text.
- Back text must fit inside the card.
- Long terms may wrap to two lines in the footer.

---

## 5. Spacing System

Base unit: `4px`

| Token | Value | Use |
|---|---:|---|
| `--space-1` | `4px` | Tight offsets |
| `--space-2` | `8px` | Small gaps |
| `--space-3` | `12px` | Card shell padding |
| `--space-4` | `16px` | Inner content |
| `--space-5` | `20px` | Section spacing |
| `--space-6` | `24px` | Grid gap |
| `--space-8` | `32px` | Page sections |
| `--space-10` | `40px` | Desktop page padding |

Page spacing:

| Breakpoint | Padding |
|---|---:|
| Desktop | `48px 40px` |
| Tablet | `32px 28px` |
| Mobile | `20px 16px` |

Grid spacing:

| Breakpoint | Gap |
|---|---:|
| Desktop | `36px` column / `40px` row |
| Tablet | `28px` |
| Mobile | `20px` |

---

## 6. Components

### Component: Flashcard

#### Dimensions

The card should feel like the reference, but cropped shorter because the stats are removed.

It should not be square.

| Property | Value |
|---|---|
| Aspect ratio | `260 / 330` |
| Desktop target size | `260px × 330px` |
| Tablet target size | `240px × 305px` |
| Mobile width | `100%`, max `300px` |
| Border radius | `10px` outer shell |
| Outer padding | `8px` |
| Inner panel radius | `8px` |
| Shadow | `0 8px 20px rgba(0, 0, 0, 0.12)` |

Reference interpretation:
- Keep the original card width/feel.
- Remove the stats area.
- Keep only a short white title strip under the colored panel.
- The resulting card is shorter than the original full stat card, but still vertical.

#### Front Panel Shape

The colored panel sits inside the white card shell.

It does not fill the whole card.

The panel should be approximately square, similar to the top visual area in the reference.

| Panel Property | Value |
|---|---|
| Width | `100%` of inner card width |
| Height | `calc(100% - 52px)` |
| Footer/title strip | `52px` |
| Clip | top-left tab cut and bottom-right diagonal cut |

Panel clip-path:

```css
clip-path: polygon(
  12% 0%,
  100% 0%,
  100% 88%,
  88% 100%,
  0% 100%,
  0% 12%
);
```

The top-left clipped area creates the white tab where the `Rust` label sits.

The bottom-right diagonal cut should match the collectible-card reference.

#### Front Anatomy

```text
┌────────────────────┐
│ Rust               │
│╲                   │
│ ╲                  │
│                    │
│       icon         │
│                    │
│               ╱    │
│______________/     │
│ STRUCT             │
└────────────────────┘
```

| Slot | Position | Content | Style |
|---|---|---|---|
| Top label | White tab/shell area, outside the clipped color panel | `Rust` | Card label |
| Icon | Center of colored panel | One mapped icon | `72–96px` desktop |
| Term | White footer/title strip, bottom-left | Rust term only | Front term short/long |

Front content rules:
- Allowed: `Rust`, one mapped icon, one Rust term.
- Not allowed: definitions, stats, bars, sessions, buttons, metadata, use cases.
- The term must not be centered in the colored panel.
- The term must sit where `ZEUS` sits in the reference.
- The `Rust` label must sit where `2024` sits in the reference, on the white shell/tab area outside the gradient panel.
- The icon must sit where the object sits in the reference.

#### Back Anatomy

The back should preserve the same outer card size and clipped inner panel language.

The back uses a lightly tinted version of the front card gradient so the text remains readable.

```text
┌────────────────────┐
│ Rust               │
│╲                   │
│ STRUCT             │
│                    │
│ MEANING            │
│ text text text     │
│ ────────────────   │
│ WHEN TO USE IT     │
│ text text text     │
│ ────────────────   │
│ EXAMPLE            │
│ code               │
└────────────────────┘
```

| Slot | Content | Style |
|---|---|---|
| Top label | `Rust` | Same position as front |
| Title | Term | Back title |
| Section 1 | Meaning | Section label + body |
| Section 2 | When to use it | Section label + body |
| Section 3 | Example | Section label + code |

Back rules:
- Same size as front.
- Same white shell as front.
- Use the same clipped inner shape as the front.
- Inner back panel background must be a pale/tinted version of the front gradient.
- Use high-contrast dark text.
- Dividers use `--color-rule`.
- No illustration on back.

Back panel background example:

```css
background:
  linear-gradient(
    135deg,
    color-mix(in srgb, var(--card-grad-start) 18%, white),
    color-mix(in srgb, var(--card-grad-end) 18%, white)
  );
```

If `color-mix()` is not supported, use fixed pale gradients such as:

```css
background: linear-gradient(135deg, #F0EBFF 0%, #F8F5FF 100%);
```

---

## 7. Icon Style

Icon style reference:

```text
game/favicons.png
```

Use `favicons.png` as the visual style reference for icon treatment, not as the flashcard vocabulary data source.

Use simple flat white/off-white glyphs inside the colored panel.

Icon rules:

| Property | Rule |
|---|---|
| Position | Centered in the colored panel |
| Size | `72–96px` desktop, `56–76px` mobile |
| Count | Max one icon per card |
| Color | White or off-white |
| Style | Flat glyph / filetype-style / developer icon |
| Fallback | Use the Rust icon or a simple abstract glyph only if no better icon exists |

Mapping rules:
- Use the Rust icon for Rust-specific core concepts if no clearer icon exists.
- Use a cube/package icon for `Struct`, `Crate`, or data types.
- Use brackets for `Tuple`, `Array`, or grouped values.
- Use a question-mark icon for `Option`.
- Use an exclamation or warning icon for `Result` / `Panic`.
- Use stacked layers for `References` or module-like concepts.
- Use code brackets for `Trait`, `Impl`, or functions.
- Use quote/text icon for `String`.
- Use hash/grid icon for `HashMap`.
- Use copy/duplicate icon for `Clone` and `Copy`.

Do not use:
- emoji
- unrelated filetype icons
- random decorative icons
- clip art
- 3D objects
- busy generated images
- icon plus text inside the colored panel

---

## 8. Layout Patterns

Use the page layout from `layout1.jpg` as the base placement reference, and `game/card ex.png` as the approved applied layout.

The layout should feel like a card collection/gallery.

Do not use:
- dashboard sidebar
- large hero
- filter nav
- feature cards
- marketing footer blocks

### Desktop

| Property | Value |
|---|---|
| Main structure | Left card grid + right preview rail |
| Card grid columns | `3` |
| Gap | `36px` column / `40px` row |
| Left grid width | `900px` |
| Right preview rail width | `320px` |
| Main column gap | `56px` |
| Alignment | Center |

Desktop should visually resemble `game/card ex.png`: compact title at top, card grid on the left, front/back specimen cards on the right.

### Header

| Property | Value |
|---|---|
| Placement | Top-left above grid |
| Content | Rust icon/mark, `Rust Flashcards`, one short subtitle |
| Height | Compact, not hero-sized |
| Separator | Thin horizontal rule below header |

Header rules:
- The title block is allowed because it appears in the approved mockup.
- It must stay compact.
- It must not become a marketing hero.

### Right Preview Rail

| Property | Value |
|---|---|
| Placement | Right side of desktop layout |
| Content | One large card front example + one large card back example |
| Purpose | Shows both states of the flashcard component |
| Mobile behavior | Move below grid or hide in V1 mockup if cramped |

Right rail rules:
- Allowed in the design mockup because it appears in `game/card ex.png`.
- Do not make it a dashboard panel.
- Do not add controls inside it.

### Bottom Info Strip

| Property | Value |
|---|---|
| Placement | Under card grid |
| Content | 3-4 small icon/text principles |
| Style | Minimal, thin top rule, compact |

Bottom strip rules:
- Allowed if it remains like `game/card ex.png`.
- It should explain the learning mode briefly, not sell the product.

### Large Desktop Optional

If the viewport is very wide, a 4-column grid is allowed only if cards remain at their correct proportions and do not shrink.

| Property | Value |
|---|---|
| Columns | `4` |
| Min viewport | `1280px` |
| Max grid width | `1180px` |

### Tablet

| Property | Value |
|---|---|
| Columns | `2` |
| Gap | `28px` |
| Max grid width | `620px` |
| Alignment | Center |

### Mobile

| Property | Value |
|---|---|
| Columns | `1` |
| Gap | `20px` |
| Max card width | `300px` |
| Alignment | Center |

---

## 9. Navigation

No navigation in V1.

Do not add:
- top nav
- side nav
- breadcrumbs
- menu
- filters
- search
- tabs
- category buttons

The page opens directly into the card grid.

Optional:
- A small page title above the grid is allowed.
- It must not become a hero section.

---

## 10. Accessibility

Requirements:
- Cards are buttons or focusable elements.
- Mouse click flips the card.
- Touch tap flips the card.
- `Enter` flips focused card.
- `Space` flips focused card.
- `Escape` may return a flipped card to front.
- Focus ring uses `--color-focus`.
- Text contrast must be readable.
- Back text must not overflow on mobile.
- Motion must be short and user-triggered.
- No information depends only on color.

Focus state:

```css
.flashcard:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 6px;
}
```

ARIA guidance:
- The card button should expose the term.
- Example: `aria-label="Flip STRUCT flashcard"`.
- When flipped, update `aria-pressed="true"`.

---

## 11. Motion & Animation

| Motion | Duration | Easing | Rule |
|---|---:|---|---|
| Hover lift | `150ms` | `ease-out` | Move up `2px` |
| Flip | `420ms` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Rotate in place |
| Focus | instant | none | Show outline |

Do not use:
- glow
- bounce
- continuous motion
- layout-shifting animation
- rotating icons
- animated gradients

Implementation notes:

```css
.flashcard {
  perspective: 1000px;
}

.flashcard-inner {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 420ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.flashcard[aria-pressed="true"] .flashcard-inner,
.flashcard.is-flipped .flashcard-inner {
  transform: rotateY(180deg);
}

.flashcard-face {
  backface-visibility: hidden;
}

.flashcard-back {
  transform: rotateY(180deg);
}
```

The flip must not change card size or grid layout.

---

## 12. Design Tokens

```css
:root {
  --color-page-bg: #F1EFEA;
  --color-card-shell: #FFFFFF;
  --color-card-back: #FFFDF8;
  --color-ink: #0B0D12;
  --color-muted: #4B5563;
  --color-rule: rgba(11, 13, 18, 0.16);
  --color-focus: #111111;

  --grad-purple: linear-gradient(135deg, #6F62DF 0%, #8378EA 32%, #9F90F0 64%, #C1B3FB 100%);
  --grad-gold: linear-gradient(135deg, #D99700 0%, #EDB51F 34%, #F3C84F 68%, #FFDF86 100%);
  --grad-pink: linear-gradient(135deg, #DE4775 0%, #EA6689 34%, #F0868A 68%, #F6A56F 100%);
  --grad-lime: linear-gradient(135deg, #A8D92F 0%, #C5E94E 34%, #DAF06F 68%, #EFF8A7 100%);
  --grad-violet: linear-gradient(135deg, #8739AA 0%, #A64FC0 34%, #BF6BD1 68%, #DA91E4 100%);
  --grad-cyan: linear-gradient(135deg, #14A6C8 0%, #35BFDA 34%, #6BD5E6 68%, #A8EDF0 100%);
  --grad-blue: linear-gradient(135deg, #3F78E0 0%, #6095EB 34%, #84B1F2 68%, #B3D4FB 100%);

  --back-purple: linear-gradient(135deg, #F0EBFF 0%, #F8F5FF 100%);
  --back-gold: linear-gradient(135deg, #FFF6D8 0%, #FFFBEF 100%);
  --back-pink: linear-gradient(135deg, #FFE9EF 0%, #FFF2EE 100%);
  --back-lime: linear-gradient(135deg, #F1FADC 0%, #FAFDF0 100%);
  --back-violet: linear-gradient(135deg, #F5E9FA 0%, #FCF5FF 100%);
  --back-cyan: linear-gradient(135deg, #DFFAFF 0%, #F5FEFF 100%);
  --back-blue: linear-gradient(135deg, #EAF2FF 0%, #F6FAFF 100%);

  --font-ui: "Space Grotesk", "Satoshi", "Neue Montreal", Inter, system-ui, sans-serif;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;

  --card-width: 260px;
  --card-height: 330px;
  --card-radius: 4px;
  --card-padding: 8px;
  --card-title-strip: 52px;
  --card-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);

  --panel-radius: 8px;
  --panel-clip: polygon(12% 0%, 100% 0%, 100% 88%, 88% 100%, 0% 100%, 0% 12%);
}
```

---

## 13. Screens / Wireframes

### V1 Screen: Card Grid

```text
Warm light grey canvas

                 Rust Flashcards

┌────────────┐  ┌────────────┐  ┌────────────┐
│ Rust       │  │ Rust       │  │ Rust       │
│╲           │  │╲           │  │╲           │
│            │  │            │  │            │
│    icon    │  │    icon    │  │    icon    │
│            │  │            │  │            │
│        ╱   │  │        ╱   │  │        ╱   │
├───────╱────┤  ├───────╱────┤  ├───────╱────┤
│ OWNERSHIP  │  │ STRUCT     │  │ ENUM       │
└────────────┘  └────────────┘  └────────────┘

┌────────────┐  ┌────────────┐  ┌────────────┐
│ Rust       │  │ Rust       │  │ Rust       │
│╲           │  │╲           │  │╲           │
│            │  │            │  │            │
│    icon    │  │    icon    │  │    icon    │
│            │  │            │  │            │
│        ╱   │  │        ╱   │  │        ╱   │
├───────╱────┤  ├───────╱────┤  ├───────╱────┤
│ RESULT     │  │ VEC        │  │ HASHMAP    │
└────────────┘  └────────────┘  └────────────┘
```

No other screens in V1.

---

## 14. Developer Handoff

Mockup target:

```text
docs/design/prototypes/rust-flashcards-card-grid.html
```

Build requirements:
- single HTML file
- no backend
- no framework
- 8–12 sample cards
- front card matches `game/design 1.webp` proportionally
- Rust label appears where `2024` appears
- icon appears where the object appears
- term appears where `ZEUS` appears
- stats area is removed
- card still has a short white title strip
- card flip works on click/tap
- card flip works on keyboard Enter/Space
- responsive grid works

Must not include:
- nav
- hero
- CTA
- intro marketing copy
- search/filter controls
- dashboard sidebar
- square cards
- text centered in the colored panel
- flat color blocks

QA before showing:
- Card placement follows `game/layout1.jpg`.
- Overall applied layout follows `game/card ex.png`.
- Single-card anatomy follows `game/design 1.webp`.
- Background is warm light grey.
- Cards are vertical, not square.
- Grid is 3 columns on standard desktop.
- Right preview rail shows card front and card back.
- Front has only `Rust`, one icon, and one term.
- `Rust` is in the white top-left tab area.
- Term is in the white footer/title strip.
- Icon is centered in the gradient panel.
- Gradients are soft and matte, not saturated.
- Flip does not shift layout.
- Back is readable and uses a pale tint of the front card color.
- Mobile is readable.
