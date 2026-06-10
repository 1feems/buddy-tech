---
title: "Lesson 8 — Collections"
description: "Vectors, HashMaps, and dynamic data in Rust — source needed."
---

# Lesson 8 — Collections

**Source:** No transcript yet — see note below
**Course:** Learning Rust for Solana

---

## What this topic covers

Collections are types that can hold multiple values of the same kind — and grow or shrink at runtime.

Key Rust collections:
- **`Vec<T>`** — a growable list of values (equivalent to an array in JavaScript)
- **`HashMap<K, V>`** — key-value pairs, like a dictionary or object
- **`BTreeMap<K, V>`** — sorted key-value pairs, useful on-chain

---

## Why this topic matters for Solana

- Storing multiple subscribers on a plan requires a `Vec<Pubkey>`
- Account lookups and per-user state often use maps
- On-chain `Vec` is tricky — you must pre-allocate space when creating an account
- Off-chain tests and clients use collections heavily in TypeScript/JavaScript

---

## Source gap — no transcript yet

This topic is **not covered** in the Ackee School videos pulled so far.

Only pull a new source if you need collections to make progress on the subscription contract. For the basic version of the contract (single subscriber per plan), collections are not required — each subscriber has their own `SubscriptionAccount`.

When a source arrives, build full 5 pages for this lesson.

---

## Pages

- [Synthesis →](./02-synthesis.md)
