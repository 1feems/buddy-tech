---
title: "Lesson 7 — Enums and Pattern Matching"
description: "Enums and match — how Rust handles multiple possible states and values."
---

# Lesson 7 — Enums and Pattern Matching

**Source:** Ackee School of Solana — Lesson 2: Rust 101
**Course:** Learning Rust for Solana

---

## What this topic covers

An enum is a type that can be one of several named options. In Rust, enums are more powerful than in most languages — each variant can carry its own data.

`match` is the tool for handling enums. It forces you to handle every possible case — the compiler will not let you ignore one. This is why Rust programs rarely crash on unexpected states.

---

## Why this topic matters for Solana

- Custom error types in Anchor are enums (`#[error_code] pub enum ErrorCode`)
- `Result<T, E>` and `Option<T>` — the two most common types in any Rust program — are both enums
- Pattern matching is how you handle them without crashing
- Every time your program returns an error to a client, it is returning an enum variant

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 2 — Rust 101 for Solana Developers**:

- `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md` — enums + Result + Option section
- `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md` — worked examples

Also see **Ackee School Lesson 5 — Dev and Debug** for how errors surface during program testing.

---

## Pages

- [Synthesis →](./02-synthesis.md)
