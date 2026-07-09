# Rust Buddy — Design System

Last updated: 2026-07-09
Status: Active — apply to all Rust Buddy web pages

---

## 01 Foundations

### Colors

```css
--color-bg:         #FFFFFF;    /* page background */
--color-surface:    #1E1E1A;    /* dark panel surface */
--color-primary:    #FF7657;    /* orange — logo, accents, active states */
--color-secondary:  #C5E94E;    /* lime — nav pills, hero labels */
--color-ink:        #171714;    /* primary text */
--color-muted:      #77766F;    /* secondary text, breadcrumbs */
--color-border:     #171714;    /* hard 1px borders (used sparingly) */
```

#### Home page card gradients

| Card | Color | Gradient |
|---|---|---|
| 01 / Exercises | Pastel orange | `linear-gradient(135deg, #FFB49A 0%, #FFC282 50%, #FFD9B8 100%)` |
| 02 / Flashcards | Light lime | `linear-gradient(135deg, #CCF25F 0%, #DCFA8A 40%, #F3FFCA 100%)` |
| 03 / Resources | Pastel pink | `linear-gradient(135deg, #F07898 0%, #F59DB8 40%, #FAC8B4 100%)` |

#### Flashcard deck gradients

| Deck | Name | Front gradient |
|---|---|---|
| 01 | Lime | `135deg, #A8D92F 0%, #C5E94E 34%, #DAF06F 68%, #EFF8A7 100%` |
| 02 | Orange | `135deg, #FF7657 0%, #F97316 50%, #E85D04 100%` |
| 03 | Cyan | `135deg, #14A6C8 0%, #35BFDA 40%, #A8EDF0 100%` |
| 04 | Pink | `135deg, #DE4775 0%, #EA6689 40%, #F6A56F 100%` |
| 05 | Yellow | `135deg, #E8C800 0%, #F5DC3A 40%, #FFFD74 100%` |

Flashcard card shell background: `#F2F5F7`
Deck colors repeat from Lime for decks 06+.

---

### Typography

Font: **Inter** (single family across the entire site)

```css
font-family: "Inter", system-ui, sans-serif;
```

| Role | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|
| Home hero title | 68px | 500 | 1 | -0.05em |
| Landing page hero title | clamp(36px, 4vw, 58px) | 700 | 1 | -0.04em |
| Home card title | 26px | 800 | 1.1 | -0.03em |
| Home card label | 10px | 700 | 1 | 0.08em (uppercase) |
| Home card desc | 12px | 400 | 1.6 | 0 |
| Landing hero desc | 14px | 400 | 1.6 | 0 |
| Nav link | 11px | 700 | 1 | 0.05em (uppercase) |
| Logo | 16px | 800 | 1 | -0.03em |
| Body | 14px | 400 | 22.75px | 0 |
| Code | SF Mono / Fira Code — 13px | 400 | 1.7 | 0 |

All new large headings must use `clamp()` for responsive sizing instead of fixed pixel values.

---

### Spacing

Base unit: **12px**

| Token | Value | Usage |
|---|---|---|
| xs | 4px | tight gaps, icon margins |
| sm | 12px | base rhythm unit |
| md | 16px | card internal spacing |
| lg | 24px | section top padding |
| xl | 32px | card padding, section gaps |
| 2xl | 48px | page bottom padding |
| hero-gap | 56px | home page: hero to cards |
| card-gap | 32px | home page: between cards |
| landing-card-gap | 16px–20px | exercise/flashcard grids |

---

### Shadows

```css
/* Card hover */
box-shadow: 0 24px 52px -8px rgba(0,0,0,0.2);

/* Flashcard deck hover */
box-shadow: 0 20px 40px rgba(0,0,0,0.16);

/* Subtle panel */
box-shadow: 0px 8px 30px 0px rgba(0,0,0,0.04);
```

---

### Motion

| Property | Value |
|---|---|
| Duration | 200ms |
| Easing | ease |
| Card hover | `translateY(-4px)` |
| Transition | `transform 200ms ease, filter 200ms ease` |

---

### Breakpoints

| Device | Width |
|---|---|
| Mobile | 0–767px |
| Tablet | 768–1023px |
| Desktop | 1024px+ |

All pages must remain usable from 320px wide screens through large desktop displays.

---

## 02 Layout

### Responsive Design

All Rust Buddy pages must be fully responsive across mobile, tablet, laptop, and desktop. New pages and components must follow these rules without exception.

**Implementation file:** `_design/responsive.css` — the single CSS file that owns all mobile overrides. Every page links to it AFTER its inline `<style>` block. Never add `@media` blocks to individual page `<style>` tags.

```html
<!-- Correct link order in every page <head> -->
<link rel="stylesheet" href="../_design/styles.css">
<style>
  /* desktop-only page styles here */
</style>
<link rel="stylesheet" href="../_design/responsive.css">
```

#### General rules

- Never allow horizontal scrolling.
- Never use fixed page widths.
- Cards and grids should wrap naturally.
- Tables may scroll horizontally when necessary.
- Avoid absolute positioning for page layout.
- Preserve the spacing scale defined in 01 Foundations.

#### Layout rules by breakpoint

| Breakpoint | Rule |
|---|---|
| Desktop | Multi-column layouts permitted |
| Tablet | Two-column layouts stack only when readability is affected |
| Mobile | Side-by-side layouts become single column; content flows top-to-bottom |

#### Images & Media

- Images use `width: 100%`.
- Height stays automatic unless a crop is intentionally required.
- Images, videos, and illustrations must never overflow their parent container.

#### Buttons & Interactive Elements

- Minimum touch target: 48px height.
- Primary buttons may expand to full width on mobile where appropriate.
- Interactive elements must have adequate spacing for touch input.

---

### Grid System

TBD

---

### Containers

```css
/* Desktop */
max-width: 1400px;
margin: 0 auto;
padding-inline: 40px;

/* Tablet */
padding-inline: 24px;

/* Mobile */
padding-inline: 16px;
width: 100%;
```

---

### Layout Patterns

TBD

---

## 03 Components

### Navigation

#### Home page nav

No border. Logo and links sit flush on white background.

```css
/* Header */
padding: 16px 40px;
/* no border-bottom */

/* Logo "Rust Buddy" */
font-size: 16px;
font-weight: 800;
letter-spacing: -0.03em;
color: #FF7657;

/* Nav links — lime pills */
font-size: 11px;
font-weight: 700;
letter-spacing: 0.05em;
text-transform: uppercase;
background: #C5E94E;
color: #171714;
padding: 5px 14px;
border-radius: 20px;
gap: 8px;
```

#### Landing page nav (exercises, flashcards, resources)

Same pill style. Left side shows breadcrumb: `Rust Buddy / [Section]`

```css
/* "Rust Buddy" breadcrumb link */
font-size: 16px;
font-weight: 800;
letter-spacing: -0.03em;
color: #FF7657;

/* "/" separator */
color: #77766F;
font-size: 14px;

/* Section name */
font-size: 14px;
font-weight: 500;
color: #77766F;

/* Nav links — same lime pill as home */
background: #C5E94E;
color: #171714;
padding: 5px 14px;
border-radius: 20px;
font-size: 11px;
font-weight: 700;
gap: 8px;
```

#### Responsive nav

Desktop (1024px+)
- Logo left, nav pills right — single row.
- Header padding: `16px 40px`.

Tablet (768–1023px)
- Same single-row layout.
- Header padding: `16px 24px`.

Mobile (0–767px)
- Header splits into two rows:
  - Row 1: logo centered.
  - Row 2: nav pills centered in a full-width row below the logo.
- Pills keep the same lime style but padding reduces to `5px 10px`.
- Header padding: `12px 16px`.
- No hamburger menu.
- Pills must never overflow — if a new nav item is added, revisit this layout.

```css
@media (max-width: 767px) {
  .site-header {
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
  }
  .nav-links {
    justify-content: center;
  }
  .nav-link {
    padding: 5px 10px;
  }
}
```

---

### Buttons

TBD

---

### Cards

#### Home page cards

Three tall portrait cards centered on the page. Full colored background with the notch clip-path shape.

**Dimensions**

```
Width:   300px (fixed)
Height:  480px (fixed)
Gap:     32px between cards
Grid:    repeat(3, 300px), justify-content: center
Padding: 32px
```

**Clip-path (notch shape)**

Derived from flashcards deck-panel path (178×215), scaled to 300×480 (scale X 1.685, scale Y 2.233):

```css
clip-path: path('M 52 0 L 282 0 a 19 25 0 0 1 19 25 L 300 404 Q 300 431 292 443 L 265 469 Q 263 480 253 480 L 19 480 a 19 25 0 0 1 -19 -25 L 0 60 L 15 60 Q 24 60 27 49 L 42 11 Q 47 0 52 0 Z');
```

To reuse at a different size, scale both coordinate sets proportionally from the original 178×215 path in `flashcards/index.html`.

> **Mobile:** Cards stay at exactly 300px fixed width on mobile and are centered horizontally. The clip-path does not change. On a standard phone (375px+) this leaves ~37px on each side, which looks intentional. No path recalculation needed.

**Card structure (top → bottom)**

```
[card-top]    label (10px, uppercase, rgba(0,0,0,0.4)) — left
              arrow button (28×28px circle, rgba(0,0,0,0.1)) — right
[card-icon]   icon SVG centered, flex: 1
[card-bottom] title (26px, 800)
              desc (12px, 400, rgba(0,0,0,0.55))
```

**Card icons**

| Card | Icon | Source |
|---|---|---|
| Exercises | Faceted diamond (outline) | minimal-logo-set.png row 4, col 2 |
| Flashcards | Stacked card panels (outline) | minimal-logo-set.png row 2, col 4 |
| Resources | Concentric rings (outline) | minimal-logo-set.png row 6, col 4 |

All icons: single-line outline style, `rgba(0,0,0,0.45)` stroke on light cards.

**Responsive behavior**

| Breakpoint | Layout |
|---|---|
| Desktop | Three cards in one row |
| Tablet | Two-column grid |
| Mobile | Single column, max-width 340px, centered |

---

### Forms

TBD

---

### Modals

TBD

---

### Tables

TBD

---

### Code Blocks

TBD

---

### Badges

TBD

---

### Icons

All icons use a single-line outline style. Stroke color: `rgba(0,0,0,0.45)` on light backgrounds.

Icon sources are documented per component above. Full icon inventory: TBD

---

## 04 Patterns

### Home Page

Hero title: 68px, weight 500. Two-column grid layout (title left, tagline right).

```css
/* Hero */
display: grid;
grid-template-columns: 1fr 1fr;
gap: 40px;
align-items: start;

/* Mobile: stack vertically, reduce title to clamp(36px, 8vw, 68px) */
```

Below the hero: three product cards (see 03 Components → Cards).

---

### Landing Pages (Exercises, Flashcards, Resources)

Consistent hero applied across all three. Apply to any new landing page added.

```css
/* Hero section */
padding: 24px 40px 28px;
display: grid;
grid-template-columns: 1fr 1fr;
gap: 40px;
align-items: end;
max-width: 1400px;
margin: 0 auto;

/* Page label — lime pill */
display: inline-block;
font-size: 11px;
font-weight: 700;
letter-spacing: 0.05em;
text-transform: uppercase;
background: #C5E94E;
color: #171714;
padding: 5px 14px;
border-radius: 20px;
margin-bottom: 24px;

/* Hero title */
font-size: clamp(36px, 4vw, 58px);
font-weight: 700;
line-height: 1;
letter-spacing: -0.04em;
color: #171714;

/* Hero description */
font-size: 14px;
font-weight: 400;
line-height: 1.6;
color: #77766F;
max-width: 360px;

/* Cards section */
padding: 24px 40px 80px;
```

**Responsive behavior**

| Breakpoint | Layout |
|---|---|
| Desktop | Two-column layout |
| Tablet | Reduce spacing between columns |
| Mobile | Stack vertically; hero content before artwork; remove max-width restrictions on text where needed |

---

### Exercise Pages

TBD

---

### Flashcards

TBD

---

### Resources

TBD

---

## 05 Content

### Copy Guidelines

TBD

---

### Tone of Voice

TBD

---

### Empty States

TBD

---

### Error Messages

TBD

---

## 06 Development

### Coding Standards

TBD

---

### File Structure

TBD

---

### Naming Conventions

TBD

---

### Performance

TBD

---

### Accessibility

TBD

---

## 07 Reference

### Do's & Don'ts

#### Do
- Logo "Rust Buddy" is always orange (#FF7657), never black
- Nav links are always lime pills (#C5E94E) with black text
- Landing page hero labels are always lime pills — same style as nav
- Home cards are always 300×480px fixed on desktop — do not flex-stretch them
- Use the notch clip-path for any new card that matches the home card design
- Keep hero title on one line — use clamp(36px, 4vw, 58px) for sub-pages
- Use `clamp()` for all new large headings

#### Don't
- Don't add border-bottom to the nav header
- Don't add border-bottom between the hero and content on landing pages
- Don't use `<br>` tags in hero titles
- Don't use Space Grotesk — Inter only
- Don't use the old #F1EFEA background — retired
- Don't add numbered labels to home cards in ALL CAPS (use "01 / Exercises" not "01 / EXERCISES")
- Don't use fixed page widths
- Don't allow horizontal scrolling

---

### Changelog

| Date | Change |
|---|---|
| 2026-07-09 | Specced mobile nav: two-row stacking layout, no hamburger; clip-path on mobile still TBD |
| 2026-07-09 | Restructured into 7-section format; added Responsive Design, Breakpoints, Containers; flagged mobile clip-path and hamburger menu as TBD |
| 2026-06-30 | Initial design system created |
