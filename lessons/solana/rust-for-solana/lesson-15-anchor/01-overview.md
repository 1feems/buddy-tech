---
title: "Lesson 15 — Anchor Framework Introduction"
description: "What Anchor is, why it exists, and how it changes the way you write Solana programs."
---

# Lesson 15 — Anchor Framework Introduction

**Recording:** YouTube — Josh, Solana development channel
**Transcript:** pipeline/transcripts/solana/rust-for-solana/raw/lesson-15-anchor-introduction.txt
**Course:** Learning Rust for Solana

---

## What this video covers

This is the practical entry point for writing real Solana programs. Josh walks through the Anchor framework from scratch — what it is, what it handles for you, and how to build and test a working Solana program using it.

The video converts a verbose native Solana program (from a previous series) into a clean Anchor program with the same functionality in a fraction of the code.

---

## What Anchor solves

Writing Solana programs without Anchor requires:
- Manual serialization and deserialization of all account data
- Writing security checks for every account by hand
- Defining your account types twice — once in Rust, once in JavaScript

Anchor handles all three automatically.

---

## Topics covered

- What Anchor is and what problems it solves
- Anchor CLI commands: `init`, `build`, `deploy`, `test`
- The `#[program]` module — where your instructions live
- Context structs with `#[derive(Accounts)]`
- The `#[account]` attribute — creating and validating accounts
- Account space allocation
- Signers and the system program
- The IDL (Interface Definition Language) — how your TypeScript client knows your program's interface
- Writing and running TypeScript integration tests
- The `init`, `mut`, and `signer` account constraints

---

## Key questions this video answers

- What is Anchor and why use it instead of writing raw Solana?
- What does `#[program]` do?
- What is a context struct and what does `#[derive(Accounts)]` generate?
- What is `init`, `payer`, and `space` on an account?
- What is the IDL and how does it connect Rust to TypeScript?
- How do I write and run Anchor tests?
- What is the difference between native Solana code and Anchor code?

---

## Pages

- [Synthesis →](./02-synthesis.md)
- [Lesson →](./03-lesson.md)
- [Study Guide →](./04-study-guide.md)
- [Exercise →](./05-exercise.md)
