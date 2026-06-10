---
title: "Lesson 13 — Smart Pointers"
description: "Box, Rc, RefCell — Rust types for heap allocation and shared ownership. Low priority for Solana development."
---

# Lesson 13 — Smart Pointers

**Source:** No transcript yet — low priority
**Course:** Learning Rust for Solana

---

## What this topic covers

Smart pointers are types that wrap a value and provide extra behavior around memory management.

- **`Box<T>`** — allocates a value on the heap instead of the stack. Used when a type's size is not known at compile time.
- **`Rc<T>`** — reference counting — lets multiple owners share a value. Single-threaded only.
- **`RefCell<T>`** — interior mutability — allows mutation through an immutable reference at runtime.

---

## Why this topic matters for Solana

**Low priority.** Solana programs rarely use smart pointers directly. The memory model for on-chain programs is tightly constrained — you work with fixed-size accounts, not heap-allocated dynamic structures.

`Box` appears occasionally when working with large data types or trait objects. `Rc` and `RefCell` are almost never needed in Anchor programs.

---

## Source gap — low priority

This topic is **not covered** in the Ackee School videos and is **low priority** for writing your subscription contract.

Do not pull a new source for this lesson until you encounter a specific situation where smart pointers are blocking progress. That is unlikely to happen in the basic contract.

---

## Pages

- [Synthesis →](./02-synthesis.md)
