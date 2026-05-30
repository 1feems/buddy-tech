# Education Template System Design

## Phase

Spec Phase.

The study guide template has been approved. This spec promotes that decision into the official education-template workflow and widens the design from one learning-guide template to one reusable template system for all education pages.

## Decision

Buddy Tech will use one master education template guide:

- `templates/EDUCATION-TEMPLATE-GUIDE.md`

That guide governs how education page templates are selected, reused, improved, or created.

The approved study guide template becomes the canonical structure for study-guide / learning-guide pages:

- Source: `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md`
- Canonical target: `templates/LEARNING-GUIDE-TEMPLATE.md`

## Problem

The project has several education page types: overview, synthesis, lesson, learning guide / study guide, homework, exercise, and notes. If each page type is handled as a fresh design problem, the workflow wastes time and creates inconsistent pages.

The system needs a simple rule:

1. Reuse an existing template when the page type already exists.
2. Optimize an existing template when the page type exists but needs improvement.
3. Create a new template only when the page type has a real new need.

## Scope

This spec covers:

- the master guide for education templates
- approval of the study guide template as canonical
- reuse of the two generated study guide drafts
- the implementation path for applying those drafts

This spec does not cover:

- regenerating the two study guide drafts
- redesigning Scoping Buddy
- redesigning the full lesson content pipeline
- changing social media templates

## Approved Sources

Use these brainstorm artifacts as the approved source material:

| Artifact | Use |
|---|---|
| `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md` | Canonical study guide template source |
| `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-school-lesson-2-v2.md` | Apply to Rust School Session 2 |
| `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-data-types-v2.md` | Apply to Rust for Solana Lesson 1 |

The two generated drafts should be reused, not regenerated.

## Education Template Guide Requirements

`templates/EDUCATION-TEMPLATE-GUIDE.md` must explain:

- the purpose of the education template system
- the reuse / optimize / create rule
- the main page types in the lesson system
- where canonical templates live
- how to treat LLM-only instructions versus learner-facing page content
- quality rules for beginner education pages

## Study Guide Requirements

The canonical study guide should:

- replace and improve the older active-recall-only learning-guide format
- be tutor-built, not mostly blank student journaling
- use transcript, synthesis, and optional post-session Q&A recap
- prefer tables, bullets, short explanations, and small practice prompts
- include Solana/blockchain relevance
- include AI agent relevance
- include a transcript coverage check

## Success Criteria

- `templates/EDUCATION-TEMPLATE-GUIDE.md` exists and gives future agents a clear template-selection workflow.
- `templates/LEARNING-GUIDE-TEMPLATE.md` is updated from the approved study guide draft.
- Rust School Session 2 uses the approved generated study guide draft.
- Rust for Solana Lesson 1 uses the approved generated study guide draft.
- `HANDOFF.md` records the canonical template paths after build completion.
