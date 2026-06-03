# Asset Dev — Content Pipeline

> How to turn completed lesson pages into publishable content.

**Trigger:** User asks for content from a specific lesson. Asset Dev never runs before the study track is complete for that lesson.

---

## What Asset Dev Produces

| Format | Template | Output folder |
|---|---|---|
| YouTube script | `templates/youtube-script.md` | `content/scripts/youtube/` |
| Instagram carousel | `templates/instagram.md` | `content/scripts/instagram/` |
| Article | `templates/article.md` | `content/articles/` |

---

## How to Trigger It

Tell Claude which lesson and which format:

> "Make a YouTube script from rust-for-solana Lesson 2"
> "Turn the Rust School Session 3 study guide into an Instagram post"
> "Write an article from the AI Lesson 1 lesson page"

You can ask for one format or multiple from the same lesson.

---

## Workflow

```
User names a lesson + format
        ↓
Claude reads the lesson pages for that lesson
  → 01-overview.md
  → 02-synthesis.md or 02-lesson-recap.md
  → 03-lesson.md or 03-study-guide.md
        ↓
Claude picks the right source page for the format:
  → YouTube script: draws from overview + lesson/recap
  → Instagram: draws from overview + key terms
  → Article: draws from lesson + study guide
        ↓
Claude generates content using the relevant template
        ↓
Claude saves output to content/[format]/[lesson-slug]-[format].md
        ↓
Claude commits + pushes to buddy-tech
```

---

## File Naming

| Format | Filename pattern |
|---|---|
| YouTube script | `rust-school-session-3-script.md` |
| Instagram | `rust-for-solana-lesson-2-instagram.md` |
| Article | `rust-school-session-4-article.md` |

---

## Source Priority by Format

**YouTube script** — needs a hook, narrative flow, and a CTA. Best source: lesson recap or synthesis. Supplement with overview for context.

**Instagram carousel** — needs punchy slides, max 8-10 words each. Best source: key terms + one big idea from the overview. Keep it visual and simple.

**Article** — needs depth and examples. Best source: lesson page + study guide. Use the study guide's analogies and code examples.

---

## Writing Standard

All Asset Dev output follows the same voice as lesson content:
- 10th grade reading level
- Smart friend tone, never academic
- No jargon without defining it
- Short sentences, active voice

---

## What Asset Dev Does NOT Do

- Does not build lesson pages — that is Lesson Dev's job
- Does not run before lesson pages are complete
- Does not pull from transcripts directly — always reads the finished lesson pages
