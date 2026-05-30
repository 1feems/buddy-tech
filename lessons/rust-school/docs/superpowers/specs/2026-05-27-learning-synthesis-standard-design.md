# Learning Synthesis Standard Design

## Purpose

Improve every transcript-based learning synthesis so it works as a
beginner-friendly substitute for watching the recording. Create a reusable
skill that applies the same standard whenever a course synthesis is generated
or updated from a transcript.

The learner is non-technical and benefits from clear headings, slow
explanations, definitions before jargon, small steps, and an explicit reason
each concept matters.

## Scope

Update the two existing synthesis templates so the transcript pipeline and
published lesson format use one learning standard:

- `pipeline/SYNTHESIS-TEMPLATE.md`
- `templates/synthesis.mdx`

Create a reusable skill for writing learning syntheses from transcripts. The
first content page produced with the standard will be a separate Session 2
synthesis for the transcript:

- `lessons/rust-for-solana/Beginner's Guide to Rust Data Types and Variables 🦀 .rtf`
- Source recording: `https://www.youtube.com/watch?v=MJrBLTHJPCo&t=121s`

Create that companion page as:

- `lessons/rust-school/session-2/02-synthesis-data-types-and-variables.md`

Update the existing Rust School Session 2 synthesis in this task because it
has now been requested. Other existing synthesis pages are not rewritten
unless requested later.

## Required Page Structure

Every transcript-based learning synthesis uses these sections:

1. `Overview` - what was covered in plain language.
2. `Why This Matters` - why the learner needs this topic.
3. `What You Need Before Starting` - required earlier ideas or setup.
4. `Key Terms` - a two-column `Term` / `Meaning` table.
5. `Summary` - what happened in the recording, in teaching order.
6. `Worked Examples, Step by Step` - instructor examples unpacked slowly.
7. `Key Concepts Covered` - durable explanations after the examples.
8. `Common Confusions` - beginner support, clearly labelled when not taken
   from recording questions.
9. `Try This Before Moving On` - a small readiness check for practice.
10. `Connections` - exercise, homework, next lesson, and relevant real use.
11. `Source` - recording and transcript citation.

## Writing Standard

- Write as if the reader is intelligent but has no technical background.
- Define a new technical term before relying on it.
- Keep sentences direct and headings scannable.
- Do not merely show code. For each central instructor example, explain:
  what was typed, what each line or meaningful action does, what happened
  when it ran or failed, and why the instructor showed it.
- Preserve source fidelity. Do not claim content was taught if it is not in
  the transcript.
- If transcript code is incomplete or mistranscribed, provide clean
  reconstructed code and label it as reconstructed from the demonstration.
- Distinguish `Questions from the recording` from added `Common Confusions`
  learner support.

## On-Chain Agent Payment Connection

Because the course supports building agents that receive or process on-chain
payments on Solana, each synthesis must include a concrete connection when the
topic genuinely applies. Examples include:

- choosing `u64` for lamport payment amounts;
- using `bool` for paid/verified status;
- using structs for payment receipt or agent account state;
- using `Result` for rejected or failed payments;
- using ownership and mutable borrowing when account state is read or updated.

Do not force a Solana/payment connection where the transcript concept does not
support one. State that the connection is indirect when appropriate.

## Skill Design

Create a reusable skill named `creating-learning-syntheses` that triggers when
creating or revising synthesis material from educational transcripts.

The skill should:

- locate and read the transcript and canonical template;
- capture source metadata and identify the instructor's actual teaching order;
- generate the required sections using the writing standard;
- add the on-chain agent payment connection only when justified;
- validate coverage, beginner clarity, source fidelity, and page structure.

Keep detailed page structure in a template/reference asset so the skill itself
stays concise.

## Validation

- Compare both updated templates and ensure their section structure matches.
- Run a baseline and post-skill writing scenario to check that the skill adds
  beginner explanations, worked-example purpose, and grounded payment
  relevance rather than producing only a recap.
- Generate the new Session 2 companion synthesis using the transcript and
  check every technical claim against the transcript.
