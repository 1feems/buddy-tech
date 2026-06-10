---
title: "Lesson 5 — Best Development and Debugging Practices"
description: "How to write maintainable Solana programs and debug them effectively."
---

# Lesson 5 — Best Development and Debugging Practices

**Source:** Ackee Blockchain Security — School of Solana Season 6, Lesson 5
**URL:** https://www.youtube.com/watch?v=Smqs4XsK308
**Transcript:** pipeline/transcripts/solana/rust-for-solana/raw/ackee-dev-debug-practices.txt

---

## What this lesson covers

Practical advice from security auditors and Solana developers on how to structure your code, test it properly, and debug it when things go wrong. Covers patterns used in production Solana programs.

---

## Topics covered

- Modularizing Anchor programs — moving beyond one flat `lib.rs` file
- File and folder structure for real Anchor projects (instructions, state, errors as separate modules)
- Visualizing program flow and data flow before writing code
- Using GitHub workflows and CI for automated Anchor testing
- Validating all inputs inside your program — never trust external callers
- Testing strategy: happy path is not enough
- Types of tests: integration tests, Rust unit tests, fuzz testing
- Hands-on debugging: common errors and how to fix them
- Ackee's testing tools for Anchor programs

---

## Key questions this lesson answers

- When does a Solana program outgrow a single `lib.rs` file?
- How should I structure a real Anchor project?
- What is the biggest mistake developers make with input validation?
- What is an unhappy path test and why does it matter more than a happy path test?
- What are the different levels of testing available for Anchor programs?
- What is fuzz testing and when would I use it?
- How do I read and interpret Anchor error messages during debugging?

---

## Pages

- [Synthesis →](./02-synthesis.md)
- [Lesson →](./03-lesson.md)
- [Study Guide →](./04-study-guide.md)
- [Exercise →](./05-exercise.md)
