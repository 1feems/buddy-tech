---
title: "Lesson 9 — Error Handling"
description: "How Rust handles errors — Result, Option, and custom error types in Anchor programs."
---

# Lesson 9 — Error Handling

**Source:** Ackee School of Solana — Lesson 2: Rust 101
**Course:** Learning Rust for Solana

---

## What this topic covers

Rust does not have exceptions. Instead, functions that can fail return a `Result<T, E>` — either `Ok(value)` on success or `Err(error)` on failure. The compiler forces you to handle both cases.

This lesson covers:
- How `Result` and `Option` work
- The `?` operator — a shorthand for propagating errors up
- Custom error types with `#[error_code]` in Anchor
- The `require!` macro for input validation

---

## Why this topic matters for Solana

- Every Anchor instruction returns `Result<()>` — no exceptions, just results
- All input validation in your contract uses `require!` which returns an error on failure
- Custom error types give clients readable messages when something goes wrong
- The `?` operator is how you chain multiple operations without deeply nested match statements

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 2 — Rust 101 for Solana Developers**:

- `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md` — error handling section
- `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md` — worked examples

See also Lesson 7 (Enums) — error types are enums.

---

## Pages

- [Synthesis →](./02-synthesis.md)
