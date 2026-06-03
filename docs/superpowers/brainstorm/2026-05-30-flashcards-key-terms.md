# Brainstorm — Flashcards / Key Terms Output

**Status:** Brainstorm only. Do not build until user decides to move to Spec.

---

## The Idea

Add flashcards as a third pipeline output track. Same transcript → same study guide → also generates a key terms flashcard set the user can import into Anki or a similar tool.

## Why

User wants to memorize key terms across both courses (rust-for-solana + Rust School). Exercises teach concepts through practice; flashcards reinforce vocabulary so terms stick faster.

## How It Would Work

- Each study guide already has a key terms section
- Claude reads the key terms table and generates a CSV (front = term, back = definition)
- User imports CSV into Anki — free, cross-platform, spaced repetition built in
- Could also generate a simple web flashcard page if Anki feels like friction

## What's Needed to Spec This

- Decide format: Anki CSV, plain text Q&A, or web page
- Decide trigger: manual ("make flashcards for Lesson 4") or automatic with every lesson build
- Create a flashcard template in `templates/`
- Add flashcard output to the pipeline content track

## Not Started

No template, no code, no files. This is a capture only.
