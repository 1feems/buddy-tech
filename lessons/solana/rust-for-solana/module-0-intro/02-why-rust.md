---
title: "Module 0.2 — Why Rust"
description: "Synthesis of the Why Rust 2025 video. Source for slide decks and explainer content."
source: "Why Rust in 2025 — YouTube"
transcript: "pipeline/transcripts/solana/rust-for-solana/raw/why-rust-2025-overview.txt"
---

# Why Rust

---

## The Problem

Most programming languages have memory bugs. You write code, it compiles, it ships — and then somewhere in production it crashes. Or worse, it does not crash. It silently corrupts data.

- **70% of Microsoft security vulnerabilities** come from memory errors
- These are not logic bugs — they are the language allowing unsafe behavior
- Languages like Java and Python use a garbage collector to manage memory automatically — but that causes unpredictable performance pauses

---

## What Rust Does Differently

Rust catches memory bugs **before your code runs** — at compile time, not runtime.

- It has a built-in **borrow checker** — part of the compiler that tracks every piece of data
- If you try to use data after it has been freed, the compiler refuses to build
- No garbage collector = no performance pauses
- No runtime errors from memory = no silent security holes

**The result:** As fast as C. As safe as Java. Nothing running in the background.

---

## Real-World Proof

**Discord** — Had 2-minute freezes in their Go service from garbage collection pauses. Rewrote in Rust. Freezes gone. **10x performance improvement.**

**Dropbox** — Spent 4 years rewriting their entire desktop sync engine in Rust (hundreds of billions of files). Verdict: *"Rust has been a force multiplier for our team."*

**Microsoft** — Rewriting core Windows components in Rust. 152,000 lines of font rendering code moved to Rust. 5–15% performance gain. Memory security vulnerabilities eliminated.

**AWS** — Built Firecracker (the infrastructure behind serverless computing) in Rust.

---

## The Honest Tradeoff

Rust is worth learning. It is also genuinely hard at first.

- Most developers say **3 to 6 months** to get comfortable with the borrow checker
- You will write code that looks reasonable and the compiler will reject it — with a clear explanation of why
- The mental model is different: you have to think about *who owns data* and *how long it is valid*

This is not a flaw. The compiler is teaching you something true about how computers work. Fighting it upfront is better than debugging crashes later.

---

## Why It Matters for Financial Programs

On Solana, your program handles real money.

- A memory bug is not a crashed app — it is a drained wallet
- You cannot patch a deployed blockchain program in real time
- The borrow checker is not an inconvenience — it is what makes your contract trustworthy

You are learning Rust because you are writing programs that move funds. Safety is the feature.
