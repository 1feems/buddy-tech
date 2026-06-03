# Education Template Guide

This is the master guide for Buddy Tech education page templates.

Use it before creating or updating lesson pages, study guides, exercises, homework, notes, or other learning materials.

## Core Rule

Do not start from scratch unless there is a real new page need.

Use this order:

1. **Reuse** an existing template when the page type already exists.
2. **Optimize** an existing template when the page type exists but is not working well enough.
3. **Create** a new template only when the project needs a new page type.

## Canonical Template Paths

| Page Type | Canonical Template | Purpose |
|---|---|---|
| Study guide / learning guide | `templates/LEARNING-GUIDE-TEMPLATE.md` | Tutor-built study-back page after a lesson |
| Lesson summary | `templates/LESSON-SUMMARY-TEMPLATE.md` | Main lesson explanation page |
| Lesson (practitioner) | `templates/PRACTITIONER-LESSON-TEMPLATE.md` | Concept taught in real-world context — rust-for-solana and ai-subject courses |
| Synthesis (Rust School) | `pipeline/SYNTHESIS-TEMPLATE.md` | Full session synthesis — connects general Rust to Solana; 13-section format |
| Synthesis (rust-for-solana) | `templates/RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md` | Short synthesis — connects this lesson's concept to on-chain payable agent architecture |
| Exercise | `templates/EXERCISE-TEMPLATE.md` | Hands-on coding practice — step-by-step, beginner-first |
| Source / generation prompt | `templates/PROMPT.md` | AI generation prompt and source workflow |
| Template inventory | `templates/TEMPLATE-INVENTORY.md` | Current template list and review notes |

Older or experimental templates may exist under `templates/Updated templates/` or `_archive/`. Treat this guide and the root `templates/*.md` files as the preferred canonical layer unless a newer handoff says otherwise.

## Standard Education Page Types

| Page Type | Student Job | Template Approach |
|---|---|---|
| Overview | See what the lesson covers and where it fits | Reuse an existing overview/landing structure |
| Synthesis | Understand the lesson in structured plain English | Reuse lesson-summary or synthesis structure |
| Lesson | Learn the concept with examples and context | Reuse lesson-summary template |
| Study guide / learning guide | Review, remember, and practice after the lesson | Use `templates/LEARNING-GUIDE-TEMPLATE.md` |
| Exercise | Practice one focused skill with code | Reuse exercise template if available |
| Homework | Build a larger independent assignment | Reuse homework template if available |
| Notes | Capture improvement notes and feedback | Reuse notes template if available |

## Template Selection Workflow

Before writing a page:

1. Identify the page type.
2. Check whether a canonical template already exists.
3. Check the lesson source requirements.
4. Decide whether the task is reuse, optimize, or create.
5. Name the task type in Scoping Buddy when work is being scoped.

Use these task types for scoping:

| Task Type | Example | Why It Matters |
|---|---|---|
| Approval | Approve template | Usually short, human decision |
| Spec Writing | Write design/spec doc | Writing plus decision capture |
| Plan Writing | Write implementation steps | Scope decomposition |
| Template Promotion | Move draft into canonical template | Careful merge/update work |
| Content Application | Apply generated guide to lesson | Copy/adapt/format |
| Handoff | Update resume notes | Session continuity |
| Verification | Check files/paths/headings | Completion proof |

## LLM Instructions vs Learner Content

Templates may include hidden LLM population instructions.

Final learner-facing pages should not show:

- `LLM guidance`
- `LLM POPULATION INSTRUCTIONS`
- internal source checks
- placeholder labels that were meant only for generation
- process notes about the template system

Keep generation instructions in templates. Keep lesson pages clean for the student.

## Study Guide Standard

The approved study guide template replaces and improves the older active-recall-only learning-guide format.

Canonical source:

- `templates/LEARNING-GUIDE-TEMPLATE.md`

Approved brainstorm source:

- `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md`

A study guide should:

- use the transcript or raw lesson source
- use the synthesis doc
- use a post-session Q&A recap when one exists
- explain concepts in beginner language
- prefer tables and bullets over long paragraphs
- include practice, tiny drills, and active recall
- include Solana/blockchain relevance
- include AI agent relevance
- include a transcript coverage check

## Quality Rules

All education pages should:

- use plain English at about a 10th grade reading level
- define jargon before relying on it
- keep headings predictable
- use examples when they reduce confusion
- connect Rust concepts to Solana where relevant
- avoid filler, hype, and vague encouragement
- make the next action obvious

## When To Optimize A Template

Optimize an existing template when:

- a student-facing page is too blank
- the same instructions are repeated manually across sessions
- the page does not tell the generator what source material to use
- learner-facing content accidentally includes internal notes
- the template no longer matches the real workflow

Record meaningful template changes in a Spec Phase doc before implementation.

## When To Create A New Template

Create a new template only when:

- the page type does not already exist
- an existing template would need to be bent so far that it becomes confusing
- the new page has a distinct student job

New templates should be added to this guide after approval.
