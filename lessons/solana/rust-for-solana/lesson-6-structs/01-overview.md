---
title: "Lesson 6 — Structs"
description: "How to define and use structs in Rust — the foundation of every Anchor account."
---

# Lesson 6 — Structs

**Source:** Ackee School of Solana — Lesson 2: Rust 101
**Course:** Learning Rust for Solana

---

## What this topic covers

A struct is a named group of fields. It is how you define custom data types in Rust — and in Solana, every account is a struct.

This lesson covers how to define structs, how to create instances of them, how to use `impl` to attach methods, and how the `#[account]` attribute in Anchor turns a plain struct into an on-chain account.

---

## Why this topic matters for Solana

- Your subscription account (`SubscriptionAccount`) is a struct
- Your plan account (`SubscriptionPlan`) is a struct
- Every piece of state you store on-chain is defined as a struct
- The `#[account]` and `#[derive(Accounts)]` macros in Anchor work by annotating structs

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 2 — Rust 101 for Solana Developers**:

- `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md` — structs + impl section
- `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md` — worked examples

Also see **Ackee School Lesson 3 — Programming Model I** for how structs become Anchor accounts.

---

## Pages

- [Synthesis →](./02-synthesis.md)
