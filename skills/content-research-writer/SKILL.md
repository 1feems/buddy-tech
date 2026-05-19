---
name: content-research-writer
description: Collaborative writing partner for research, outlining, drafting, and refining content while preserving voice. Use for Instagram captions and YouTube summaries from lesson content.
source: https://github.com/ComposioHQ/awesome-claude-skills/blob/master/content-research-writer/SKILL.md
best-tool: Claude
token-cost: medium
project-use: Generate Instagram captions from "Say This Out Loud" sections and YouTube weekly summaries from 7 daily recaps
---

# Content Research Writer

## When to Use
- Writing Instagram recaps from lesson "Say This Out Loud" sections
- Compiling YouTube weekly summaries from 7 daily lesson recaps
- Drafting thought leadership content about the learning journey
- Adapting lesson content for different audiences (technical vs non-technical)

## What This Skill Does
Acts as a writing partner — structures, researches, drafts, and refines content while maintaining the learner's voice. Does not replace the voice; enhances it.

## Project Workflow

### Instagram Caption (from one lesson)
1. Take the "Say This Out Loud" section from a completed lesson
2. Ask: "Turn this into an Instagram caption — same voice, max 150 words, non-technical audience, first person"
3. Review hook strength
4. Refine if needed

### YouTube Weekly Summary (from 7 lessons)
1. Collect the Summary Cards from 7 completed lessons
2. Ask: "Write a YouTube script summarizing this week — what I learned, one breakthrough moment, what's coming next"
3. Review for flow and pacing
4. Finalize

## Collaborative Outlining Format
```markdown
# Content Outline: [Title]

## Hook
- Opening line
- Why viewer/reader should care

## Main Points
- Point 1 + example
- Point 2 + example
- Point 3 + example

## Takeaway
- What changed
- What's next
```

## Voice Guidelines
- First person always
- Plain english — no jargon without definition
- Written like explaining to a friend, not presenting to an audience
- Non-technical audience for Instagram
- Slightly more technical for YouTube (developer audience welcome)

## File Organization
```
/buddy tech/content/
├── instagram/
│   ├── lesson-01-caption.md
│   └── lesson-02-caption.md
└── youtube/
    ├── week-01-summary.md
    └── week-02-summary.md
```

## Related Skills
- Pairs with YouTube Transcript skill (input source)
- Pairs with Article Extractor (research input)
- Output feeds into the Course Resources table in Notion (Content Use: Instagram / YouTube Summary)
