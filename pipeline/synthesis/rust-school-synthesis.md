# Rust School — Course Outline

Source: Personal class recordings (Loom + Google Drive)
Added: 2026-05-19
Tags: Rust · variables · ownership · borrowing · data types · enums · Option · Result · Vec · HashMap

---

## What this is
A structured Rust school with 4 sessions (2 weeks) taught by an instructor. Covers Rust fundamentals from setup through enums and error handling. Recordings available per session.

---

## The big idea
A guided Rust course with real recordings, homework, and challenge exercises. Covers the core language features needed to understand Solana programs — variables, ownership, data types, and error handling. Not self-study; has an instructor and a structured path.

---

## Key concepts

### Session 1 — Introduction to Rust
Why Rust exists and where it's used. Framing: you won't figure it out alone, there's a clear path, support when stuck. Exposure to real-world Rust code (Ironclaw).

Recording: https://www.loom.com/share/folder/69cc455474cf45c891d4d43dd25a0143

### Session 2 — Rust Basics
- Variables
- Loops
- Functions
- Data types

Recording: https://drive.google.com/file/d/1jWbTlXqF8Z_VzeLJGISgqRaxj_aFt4dx/view?usp=sharing

### Session 3 — Ownership + Memory
- Ownership
- Borrowing
- Lifetimes
- Stack vs heap

Recording: https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing

Homework — Safe Data Transfer Program:
- Pass data between functions
- Observe ownership transfer
- Fix ownership errors using borrowing/references

Challenge exercises:
- `fn append_signature(report: &mut String)` — modify in-place
- Try creating two mutable references to the same String — what error?
- Refactor to pass data by value — what changes?
- Try returning a `&str` referencing a local variable — what happens?

### Session 4 — Collections + Enums + Error Handling
- `String` vs `&str`
- `Vec<T>`
- `HashMap`
- Enums
- `Option` and `Result`

Recording: https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing

---

## Moments worth remembering
- Session 3 homework is the ownership challenge — the exercises are exact scenarios that show up in Solana programs (passing account data between instructions, mutable vs immutable references)
- "Ironclaw" is mentioned as real-world Rust code used in the course — worth noting for context

---

## Connections
Sessions 1–4 map directly to Buddy Tech Lessons 1–8:
- Session 2 → Lessons 1 (variables), 2 (data types), 3 (functions), 4 (loops)
- Session 3 → Lesson 7 (ownership + borrowing)
- Session 4 → Lessons 5 (structs/Vec), 6 (enums), 8 (Result + error handling)

Recordings are on Loom and Google Drive — not YouTube. Transcripts need to be pasted manually from the recordings.
