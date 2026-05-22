---
title: "Session 1 — Notes"
description: "Lesson feedback, structural improvements, and questions that came up during study."
---

# Session Notes — Session 1: Introduction to Rust

> This page is not student-facing. Use it to record what the lesson missed, how the structure could improve, and any questions that came up while studying.

---

# Lesson Verdict

**Did the lesson page stand alone without watching the recording?**

- [ ] Yes — I understood everything from the page
- [ ] Mostly — I needed the recording for one or two things
- [ ] No — the recording was necessary

**What did the recording add that the lesson page did not cover?**

---

# Lesson Feedback

## What Was Missing

What concepts, explanations, or examples were in the recording but absent from the lesson page?

## What Was Confusing

What sections of the lesson page were unclear, too brief, or assumed knowledge the student didn't have?

## Structural Improvements

What would make the lesson page easier to follow? (order of sections, missing analogies, code examples needed, etc.)

## What Worked Well

What should stay exactly as it is?

---

# Common Questions

Record questions that came up while studying this session — include the answer if you found it.

| Question | Answer / Where I Found It |
|---|---|
| | |
| | |
| | |

---

# Action Items

What should be updated in `lesson.mdx` based on this review?

- [ ]
- [ ]
- [ ]

---

# Personal Notes

## Engineering Notes From Student Session

The student did not want the tutor to fill the learning guide automatically. They wanted to talk through each question, confirm their understanding, and then write the answer themselves. Tutor mode needs to default to coaching, not completion.

The student became frustrated when feedback was given without enough explanation. When the tutor changes wording, it should explain why the change matters. Example: changing "Rust blocks any code that would not work" to "Rust blocks certain mistakes" needs an explanation that logic bugs can still compile.

The student prefers short tutor responses during guided work. They explicitly asked for the tutor to say whether an answer is correct, ask follow-up questions, and avoid over-explaining unless feedback needs clarification.

The student needed help understanding the purpose of each section in the learning guide. The tutor should explain whether a section is for one-sentence summary, personal notes, proof of work, transcript-based recall, exercise answers, or whole-session recap.

The student tried to put many correct notes into "What I Learned," even though the prompt asked for one sentence. Tutor mode should help route extra material into better sections instead of treating the whole response as wrong.

The student asked whether recap sections like Code Snippets, Screenshots, Challenges, and Takeaways are tied to the transcript, homework, exercise, or the full learning experience. Future tutor behavior should clarify the source/scope of each section before asking the student to answer.

The student checked whether Session 1 had actual code in the transcript before filling Code Snippets. Tutor mode should inspect the lesson/transcript first when a recap asks for artifacts, then tell the student honestly whether the source included code.

The student asked strong conceptual comparison questions, especially why Solana uses Rust if Ethereum also cares about safety. Tutor mode should capture these as valuable learning questions, not side tangents.

The student understood the analogy "Rust compiler as strict code reviewer." Tutor mode should reuse that analogy in later feedback because it clicked.

The student benefited from distinguishing:

- compile time = before program starts
- runtime = while program is running
- compiler runs when using `cargo check`, `cargo build`, or `cargo run`
- Rust catches certain categories of bugs, not every possible bug

The tutor should ask before editing learning files, especially when the file is meant to represent the student's own understanding.

That’s more faithful to what actually happened with you as the learner.

## LLM Tutor Notes From This Session

The tutor initially moved too fast from coaching into completing the worksheet. This was not the student's intent. In future tutor mode, the LLM should distinguish between "help me understand this" and "fill this in for me."

The tutor should not edit or overwrite a student's learning guide unless explicitly asked. Learning guide files are student-authored evidence of understanding, so file edits need confirmation.

The tutor gave a correction from "any code that wouldn't work" to "certain mistakes," but did not immediately explain why. When correcting student wording, the tutor should always explain the reasoning behind the correction.

The tutor over-explained at moments when the student wanted quick validation. Tutor mode should support a shorter feedback pattern:

- "Yes, correct."
- "Small tweak..."
- "Reason..."
- "Follow-up question..."

The tutor should ask one learning-guide question at a time. The student wanted a guided walkthrough, not a full document completion.

The tutor should preserve the student's wording as much as possible. Suggested rewrites should sound like an improved version of the student's answer, not a generic polished answer.

The tutor should check the source material before answering artifact-related questions. When the student asked whether Code Snippets came from the transcript, the tutor correctly inspected the transcript and lesson files before concluding there was no code in Session 1.

The tutor should clarify section purpose before helping fill it. Some sections are for reflection, some are for proof of work, and some are for lesson feedback. The student needed that structure.

The tutor should treat student frustration as a signal to adjust mode immediately. In this session, the tutor needed to shift from "assistant completing task" to "teacher guiding understanding."

The tutor should separate:

- conceptual explanation
- answer validation
- suggested wording
- file editing

Mixing these caused confusion.

The tutor should remember that the goal of the learning guide is learning ownership. The best answer is not the most polished AI answer; it is the student's own answer made accurate.
