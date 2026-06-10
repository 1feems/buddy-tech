---
title: "Lesson 14 — Testing"
description: "How to test Solana programs — on-chain unit tests, Anchor TypeScript tests, and the full test loop."
---

# Lesson 14 — Testing

**Source:** Ackee School of Solana — Lesson 5: Dev and Debug Practices
**Course:** Learning Rust for Solana

---

## What this topic covers

Testing in Solana has two layers:

1. **On-chain unit tests** — Rust `#[test]` functions that test individual functions in isolation
2. **Anchor integration tests** — TypeScript scripts using Mocha and the Anchor client library that deploy to a local validator and call real instructions

This lesson covers how to structure both, how to write happy-path and unhappy-path tests, and how to use the Anchor workspace to talk to your deployed program from a test.

---

## Why this topic matters for Solana

- You cannot safely deploy a payment contract without tests
- The test loop is: write instruction → `anchor build` → `anchor deploy` → run TypeScript test → read result
- A failed test tells you exactly which instruction broke and why — better than debugging on-chain
- Unhappy-path tests (invalid input, wrong signer, expired subscription) prevent real money from being at risk

---

## Where to study this

Full depth on this topic is in **Ackee School Lesson 5 — Dev and Debug Practices**:

- `lessons/solana/ackee-school/lesson-5-dev-debug/02-synthesis.md`
- `lessons/solana/ackee-school/lesson-5-dev-debug/03-lesson.md`
- `lessons/solana/ackee-school/lesson-5-dev-debug/05-exercise.md` — includes a full test plan exercise for the subscription contract

---

## Pages

- [Synthesis →](./02-synthesis.md)
