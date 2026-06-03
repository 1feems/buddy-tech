# Content Queue — Task Format

Drop a task file in `pending/` when you want Hermes to create a content asset.
Hermes reads this folder at session start, processes each task, and moves it to `done/`.

---

## File naming

```
[source-type]-[session-or-lesson]-[asset-type].md
```

Examples:
- `rust-school-session-8-youtube-script.md`
- `rust-school-session-8-lesson-plan.md`
- `ai-sandy-talk-youtube-script.md`
- `rust-for-solana-lesson-3-instagram.md`

---

## Task file format

```markdown
# Task — [Asset Type]: [Title]

**Source pages:** [path to the lesson folder Hermes should read]
**Asset type:** youtube-script | instagram | article | lesson-plan
**Output path:** content/scripts/youtube/ | content/scripts/instagram/ | content/articles/ | content/lesson-plans/
**Output filename:** [what to name the finished file]
**Tone:** [plain English, 10th grade | technical | conversational]
**Length:** [short — under 5 min | medium — 8-12 min | long — 15+ min]
**Added by:** Claude / [your name]
**Date:** YYYY-MM-DD

---

## Brief

[2-3 sentences. What is this content piece about? Who is it for? What should the viewer/reader take away?]

---

## Key points to cover

- [point 1]
- [point 2]
- [point 3]

---

## Do not include

[Anything Hermes should skip — e.g. "skip the Q&A section", "don't mention the homework"]
```

---

## Asset type rules

| Asset type | Output folder | Template |
|---|---|---|
| `youtube-script` | `content/scripts/youtube/` | `templates/youtube-script.md` |
| `instagram` | `content/scripts/instagram/` | `templates/instagram.md` |
| `article` | `content/articles/` | `templates/article.md` |
| `lesson-plan` | `content/lesson-plans/` | No template yet — use sections: Hook, Core Concept, Visual Analogy, Step-by-Step, Key Terms, Call to Action |

---

## Hermes rule

Read the **source pages** listed in the task — not the raw transcript.
If the source pages do not exist, stop and report back. Do not improvise.
