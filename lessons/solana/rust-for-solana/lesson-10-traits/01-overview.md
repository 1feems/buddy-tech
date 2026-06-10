---
title: "Lesson 10 — Traits"
description: "How Rust traits work — shared behavior across types, and the backbone of Anchor's account system."
---

# Lesson 10 — Traits

**Source:** Ackee School of Solana — Lesson 2: Rust 101
**Course:** Learning Rust for Solana

---

## What this topic covers

A trait is a set of method signatures that a type can implement. If multiple types implement the same trait, you can write code that works with any of them.

Think of traits as contracts — a type promises to provide certain behavior.

This lesson covers:
- Defining and implementing traits
- Common traits: `Display`, `Debug`, `Clone`, `Copy`
- How `derive` macros implement standard traits for you automatically
- How Anchor uses traits internally (`AnchorSerialize`, `AnchorDeserialize`)

---

## Why this topic matters for Solana

- `#[derive(AnchorSerialize, AnchorDeserialize, Clone)]` on your account structs — you are implementing traits
- Anchor's `Accounts` trait is what makes the context struct work in each instruction
- Understanding traits helps you read and debug Anchor errors that mention "trait bounds not satisfied"

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 2 — Rust 101 for Solana Developers**:

- `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md` — traits section
- `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md` — worked examples

---

## Pages

- [Synthesis →](./02-synthesis.md)
