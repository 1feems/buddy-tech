# Study Guide Template Design

## Phase

Spec Phase.

The brainstorm direction is approved. The next step is to turn the approved study-guide shape into the official learning guide template and then use the already-populated examples to update/create lesson pages.

## Goal

Replace the current active-recall-only learning guide shape with a study guide that helps a beginner student:

- remember the lesson
- understand confusing parts
- practice the core skills
- connect the lesson to Solana/blockchain work
- connect the lesson to the user's AI agent project

## Problem

The current learning guide template is useful for reflection, but it is too blank and too student-authored for the new workflow.

The real workflow is:

1. Student watches a lesson.
2. Student reads the synthesis.
3. Student may ask follow-up questions in ChatGPT.
4. Buddy Tech creates a study-back guide from the transcript, synthesis, and optional Q&A recap.

The guide should not be mostly "write what you feel" prompts. It should be a tutor-built study page with concise explanations, tables, practice, and recall checks.

## Inputs

Every generated study guide must use:

| Source | Required? | Purpose |
|---|---|---|
| Transcript or raw lesson source | Yes | Full coverage of the lesson |
| Synthesis doc | Yes | Structured concepts and examples |
| Separate post-session Q&A recap | Optional | Student confusions and explanations that clicked |

The generator must ask:

> Did the student do a separate Q&A with ChatGPT after the lesson?

If yes, use the Q&A recap as a source for confusions, traps, practice, and active recall.

If no, use the in-class Q&A from the transcript plus the synthesis.

## Approved Template Shape

The canonical template should follow this order:

1. Inputs Check
2. Lesson Recap
3. Terms To Know
4. Big Idea
5. Key Concepts
6. How To Choose
7. Common Confusions
8. Beginner Traps
9. Compiler Errors As Clues
10. Practice
11. Tiny Drills
12. Active Recall
13. Relevance To Solana & Blockchain
14. Relevance To AI Agents
15. Transcript Coverage Check
16. Final Study Checklist

## Writing Rules

- Prefer tables and bullets over long paragraphs.
- Keep explanations concise.
- Use beginner language.
- Write as a Rust tutor, not as a personal journal.
- Include all important transcript topics, even if the student did not ask about them.
- Use the Q&A recap to identify what was confusing.
- Include small Rust examples when they help memory or practice.
- Always include Solana/blockchain relevance.
- Always include AI agent relevance.

## Approved Drafts

Use these brainstorm artifacts as the source of truth for implementation:

- `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md`
- `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-data-types-v2.md`
- `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-school-lesson-2-v2.md`
- `.superpowers/brainstorm/36873-1779204637/content/study-guide-reuse-tasks.md`

## Implementation Targets

Once this spec is approved:

1. Update the official learning guide template:
   - `templates/Updated templates/content template/LEARNING-GUIDE-TEMPLATE.txt`

2. Keep or archive the older root template:
   - `templates/LEARNING-GUIDE-TEMPLATE.md`

3. Update Rust School Session 2 learning guide from the already-populated example:
   - Source: `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-school-lesson-2-v2.md`
   - Target: `lessons/rust-school/session-2/04-learning-guide.md`

4. Create Learning Rust for Solana Lesson 1 learning guide from the already-populated example:
   - Source: `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-data-types-v2.md`
   - Target: `lessons/rust-for-solana/lesson-1/04-learning-guide.md`

## Success Criteria

- The official template contains enough LLM population instructions to generate a good study guide without extra explanation.
- The generated guide is concise and table-heavy.
- The guide works for both YouTube lessons with separate Q&A recaps and class lessons where Q&A is embedded in the transcript.
- The guide includes a transcript coverage check so important lesson topics are not missed.
- The guide includes useful Solana/blockchain and AI agent relevance sections.

