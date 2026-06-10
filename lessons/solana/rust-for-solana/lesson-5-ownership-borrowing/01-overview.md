---
title: "Lesson 5 — Ownership and Borrowing"
description: "Rust's ownership model — the rule that makes Rust memory-safe without a garbage collector."
---

# Lesson 5 — Ownership and Borrowing

**Source:** Ackee School of Solana — Lesson 2: Rust 101
**Course:** Learning Rust for Solana

---

## What this topic covers

Ownership is the single most important idea in Rust. Every other concept builds on it.

In most languages, the runtime or a garbage collector decides when to free memory. Rust does it differently — the compiler tracks who owns each value and enforces strict rules about how values can be shared or changed. No runtime cost. No crashes. The compiler catches the problem before your program runs.

**Borrowing** is the system for temporarily using a value without taking ownership. You can borrow something to read it (`&T`) or borrow it to modify it (`&mut T`). The compiler enforces that you cannot have both at the same time.

---

## Why this topic matters for Solana

- Every account passed into an Anchor instruction is a reference — you borrow it, you do not own it
- `&mut` is required to modify account data — Anchor enforces this at the type level
- The ownership model is why Solana programs cannot accidentally corrupt state — the compiler prevents it
- Understanding this is the difference between reading Anchor code and writing it

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 2 — Rust 101 for Solana Developers**:

- `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md` — ownership + borrowing section
- `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md` — worked examples with code

---

## Pages

- [Synthesis →](./02-synthesis.md)
