# Education Template System Implementation Plan

## Phase

Plan Phase.

This plan implements the approved education template system design:

- Spec: `docs/superpowers/specs/2026-05-29-education-template-system-design.md`

## Goal

Promote the approved study guide brainstorm into the official template workflow and create one master guide for future education templates.

## Tasks

| # | Task Type | Task | Target | Done When |
|---|---|---|---|---|
| 1 | Template Promotion | Create the master education template guide | `templates/EDUCATION-TEMPLATE-GUIDE.md` | The guide explains reuse / optimize / create rules and canonical template paths |
| 2 | Template Promotion | Promote the approved study guide template | `templates/LEARNING-GUIDE-TEMPLATE.md` | The root learning-guide template matches the approved study-guide structure |
| 3 | Content Application | Apply Rust School Session 2 generated guide | `lessons/rust-school/session-2/04-learning-guide.md` | The lesson page uses the approved generated draft |
| 4 | Content Application | Apply Rust for Solana Lesson 1 generated guide | `lessons/rust-for-solana/lesson-1/04-learning-guide.md` | The lesson page uses the approved generated draft |
| 5 | Handoff | Record canonical paths and completed work | `HANDOFF.md` | Handoff says where the education guide and study guide template now live |

## Source Artifacts

| Source | Target |
|---|---|
| `.superpowers/brainstorm/36873-1779204637/content/study-guide-template-draft-v2.md` | `templates/LEARNING-GUIDE-TEMPLATE.md` |
| `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-school-lesson-2-v2.md` | `lessons/rust-school/session-2/04-learning-guide.md` |
| `.superpowers/brainstorm/36873-1779204637/content/study-guide-example-rust-data-types-v2.md` | `lessons/rust-for-solana/lesson-1/04-learning-guide.md` |

## Build Rules

- Reuse the two generated drafts. Do not regenerate them.
- Keep learner-facing pages free of visible LLM-only instructions.
- Keep LLM population guidance inside templates, not inside final lesson pages.
- Do not redesign unrelated templates during this implementation.
- Do not change Scoping Buddy unless the task is explicitly about Scoping Buddy.

## Verification

After implementation:

1. Confirm all target files exist.
2. Confirm generated lesson pages have the expected study guide headings.
3. Confirm `templates/EDUCATION-TEMPLATE-GUIDE.md` links or names the canonical template files.
4. Confirm `HANDOFF.md` records the final state.
