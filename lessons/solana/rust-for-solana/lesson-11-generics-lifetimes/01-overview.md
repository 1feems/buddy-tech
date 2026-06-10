---
title: "Lesson 11 — Generics and Lifetimes"
description: "How Rust handles reusable code across types (generics) and tracks how long references live (lifetimes)."
---

# Lesson 11 — Generics and Lifetimes

**Source:** Ackee School of Solana — Lesson 2: Rust 101
**Course:** Learning Rust for Solana

---

## What this topic covers

**Generics** let you write one function or struct that works with many types. Instead of writing `add_u64`, `add_u32`, `add_i64` — you write `add<T>` and Rust figures out the types at compile time.

**Lifetimes** tell the compiler how long a reference is valid. They prevent use-after-free bugs — one of the most common crashes in C/C++. In Rust, the compiler tracks lifetimes automatically. You only need to write them explicitly in a few situations — most notably in Anchor context structs.

---

## Why this topic matters for Solana

- Every Anchor context struct uses a lifetime: `pub struct Subscribe<'info>`
- `Account<'info, SubscriptionAccount>` — the `'info` lifetime tells Rust that the account reference is valid for the duration of the instruction
- You do not need to understand lifetime theory deeply — you need to recognize the `'info` syntax and know not to change it

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 2 — Rust 101 for Solana Developers**:

- `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md` — generics + lifetimes section
- `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md` — worked examples

---

## Pages

- [Synthesis →](./02-synthesis.md)
