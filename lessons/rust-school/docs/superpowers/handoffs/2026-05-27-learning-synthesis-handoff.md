# Learning Synthesis Work - Handoff

**Date:** 2026-05-27  
**Project:** Buddy Tech / Rust learning content  
**Status:** Decisions agreed; implementation paused before skill, template, or new synthesis page edits.

## What The User Wants

The user is a non-technical beginner learning Rust for eventual on-chain work,
including agents that receive or process payments on Solana. Transcript-based
synthesis pages should be readable instead of watching the recording, without
assuming technical background.

The user approved a broader synthesis teaching standard. It is not only a list
of headings. The important part is the writing method:

- write as if the learner is intelligent but has no technical background;
- use clear headings, small steps, and direct explanations;
- define a technical term before relying on it;
- do not merely show code;
- for central examples, explain what was typed, what each meaningful line does,
  what happened when it ran or failed, and why the instructor showed it;
- preserve source fidelity and do not claim the transcript taught something it
  did not teach;
- label cleaned code as reconstructed when transcript code is incomplete;
- include a relevant, concrete connection to agents processing payments on
  Solana only when the topic genuinely supports it.

## Agreed Synthesis Structure

Each transcript-based learning synthesis should use:

1. `Overview`
2. `Why This Matters`
3. `What You Need Before Starting`
4. `Key Terms`
5. `Summary`
6. `Worked Examples, Step by Step`
7. `Key Concepts Covered`
8. `Common Confusions`
9. `Try This Before Moving On`
10. `Connections`
11. `Source`

Keep the existing synthesis identity and tone, including:

```md
# Session [N] — Synthesis
```

and:

```md
Read this instead of watching the recording.
```

## Two Separate Session 2 Pages

Do not merge the two transcript sources.

### Existing Original Session 2 Synthesis

File:

```text
lessons/rust-school/session-2/02-synthesis.md
```

Source: the original Rust School Session 2 class recording / cleaned
transcript. It covers variables, `mut`, constants, shadowing, data types,
functions, conditionals, and loops.

This page should eventually be updated to the improved synthesis standard.

### New Additional Synthesis Page

Create a separate page named:

```text
lessons/rust-school/session-2/02-synthesis-data-types-and-variables.md
```

Title:

```md
# Session 2 — Synthesis: Rust Data Types and Variables
```

Source transcript:

```text
lessons/rust-for-solana/Beginner's Guide to Rust Data Types and Variables 🦀 .rtf
```

Source link to include:

```text
https://www.youtube.com/watch?v=MJrBLTHJPCo&t=121s
```

This page should slowly explain Trevor Sullivan's examples in teaching order:

- unit type;
- signed and unsigned integers;
- integer sizes;
- floating-point values;
- conversion with `as`;
- booleans;
- immutability and `mut`;
- characters and text;
- tuples;
- arrays;
- slices and range endpoints.

## Correct Implementation Order

The user clarified this sequence:

For the next session, complete only this first phase:

1. Read the approved design document:
   `lessons/rust-school/docs/superpowers/specs/2026-05-27-learning-synthesis-standard-design.md`.
2. Use its wording and requirements directly. Do not redesign or shorten the
   teaching standard.
3. Create only the reusable skill:
   `skills/creating-learning-syntheses/SKILL.md`.
4. The skill must preserve the design document's `Required Page Structure`,
   `Writing Standard`, `On-Chain Agent Payment Connection`, and `Validation`
   requirements.
5. Show the skill to the user for approval before changing templates or lesson
   content.
6. After the user approves the skill, update the shared synthesis templates to
   use that same standard.

Do not update `session-2/02-synthesis.md` or create the separate YouTube-based
synthesis page until the skill and template phase has been reviewed and
approved.

Do not combine template, skill, and content changes in one approval step if the
user asks to review one first.

## Skill To Create

Requested skill name:

```text
creating-learning-syntheses
```

Correct project location, matching existing repository skills:

```text
skills/creating-learning-syntheses/SKILL.md
```

The skill should mostly reuse the approved writing standard in:

```text
lessons/rust-school/docs/superpowers/specs/2026-05-27-learning-synthesis-standard-design.md
```

The user specifically asked not to over-compress that language into a thin
checklist.

## Files And Current State

Existing committed internal design:

```text
lessons/rust-school/docs/superpowers/specs/2026-05-27-learning-synthesis-standard-design.md
```

This is an internal design note, not a learner-facing lesson page.

Current repository facts at handoff:

- `main` is ahead of `origin/main` by 2 commits from the internal design-doc work.
- `session-2/02-synthesis.md` has a staged whitespace-only cleanup that already
  existed during this work; do not accidentally discard it.
- The shared synthesis templates have **not** been updated.
- `skills/creating-learning-syntheses/SKILL.md` has **not** been created; the
  attempted patch was interrupted/rejected before it applied.
- `session-2/02-synthesis-data-types-and-variables.md` has **not** been created.
- An untracked implementation plan exists under
  `lessons/rust-school/docs/superpowers/plans/`; it was created during workflow
  drift and is not required for the learner-facing work.

## Avoid Repeating The Drift

- Do not treat the second transcript synthesis as a replacement for the
  original Session 2 synthesis.
- Do not redesign the agreed writing standard into a shorter, weaker template.
- Do not start editing templates when the user has asked to review the skill
  first.
- Do not mix unrelated working-tree changes into commits or pushes.
