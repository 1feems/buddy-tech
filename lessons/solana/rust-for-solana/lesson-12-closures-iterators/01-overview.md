---
title: "Lesson 12 — Closures and Iterators"
description: "Anonymous functions and chainable iteration in Rust — used heavily in off-chain code and tests."
---

# Lesson 12 — Closures and Iterators

**Source:** No transcript yet — see note below
**Course:** Learning Rust for Solana

---

## What this topic covers

**Closures** are anonymous functions that can capture variables from their surrounding scope. In Rust they look like `|x| x + 1`.

**Iterators** let you process sequences of values one at a time without manual index loops. Methods like `.map()`, `.filter()`, `.fold()`, and `.collect()` chain together to express data transformations concisely.

---

## Why this topic matters for Solana

- Off-chain TypeScript/JavaScript tests use closures and array methods extensively
- When processing multiple accounts or results in client code, iterators keep the code clean
- On-chain Rust programs use iterators occasionally — filtering a list of accounts, summing values

---

## Source gap — no transcript yet

This topic is **not covered** in the Ackee School videos pulled so far.

For the basic subscription contract, closures and iterators are not blocking — you can write the on-chain program without them. Pull a new source only if this becomes a blocker.

---

## Pages

- [Synthesis →](./02-synthesis.md)
