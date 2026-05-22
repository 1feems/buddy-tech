---
title: "Session 5 — Structs, impl Blocks & State Design"
description: "How Rust models real-world data as structured objects and attaches behaviour with impl blocks."
---

# Session 5 — Structs, impl Blocks & State Design

**Recording:** https://drive.google.com/file/d/1bFHNJng7zua8O0iFktyGBZ3cyiksqFKG/view?usp=sharing

---

## What this session covers

Learn how Rust models real-world data using structs and organises behaviour with impl blocks. This lesson introduces state design, methods, associated functions, and ownership inside custom types — and shows how this maps directly to the way Solana programs store and manage on-chain account data.

## Topics

- Struct definition — name, fields, types
- Creating and using struct instances
- Dot notation — accessing and updating fields
- Field init shorthand and struct update syntax
- Tuple structs and unit-like structs
- Owned data in structs — `String` vs `&str`
- `#[derive(Debug)]` — printing structs
- `impl` blocks — attaching methods to a struct
- `self`, `&self`, and `&mut self`
- Associated functions — constructors without `self`
- Multiple `impl` blocks

## Goal

Define a struct with named fields, add methods using `impl`, and understand that every piece of on-chain state in a Solana program is a struct.

---

## Pages

- [Lesson notes →](./lesson)
- [Homework →](./homework)
- [Learning guide →](./learning-guide)
