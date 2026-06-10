---
title: "Module 0.3 — Rust and Blockchain"
description: "Synthesis of the Ackee Rust 101 for Solana video. Source for slide decks and explainer content."
source: "Ackee Blockchain Security — School of Solana Season 6, Lesson 2 (Rust 101)"
transcript: "pipeline/transcripts/solana/rust-for-solana/raw/ackee-rust-101-for-solana.txt"
---

# Rust and Blockchain

---

## What a Solana Program Is

A Solana program is Rust code that lives on the blockchain.

- Deployed to a fixed address — anyone can call it
- Defines **instructions** — the actions users and other programs can trigger
- Runs identically on every validator across the network
- Cannot be changed after deployment (you deploy a new version)

When your agent sends a transaction to your contract, it calls an instruction in your program. Your Rust code runs. Funds move. State updates. Every validator confirms it.

---

## Why Rust Fits Blockchain

**No runtime surprises** — Rust catches bugs at compile time. Your program runs on thousands of validators simultaneously and cannot be patched in real time. You need confidence before it goes live.

**No garbage collector** — Solana processes thousands of transactions per second. Any background process that pauses execution would break that. Rust manages memory at compile time with zero runtime cost.

**Explicit ownership** — Every piece of data in Rust has a clear owner. This maps directly to how Solana thinks: who owns this account, who can modify it, who authorized this transaction. Rust and Solana ask the same questions.

---

## Rust Is Designed for Performance and Safety

Rust was built to be:
- As fast as C/C++ — used in operating systems, game engines, financial infrastructure
- Memory safe — the borrow checker prevents the bugs that cause 70% of security vulnerabilities
- Strongly typed — the compiler knows exactly what kind of data is in every variable

For Solana specifically: speed and safety are both required. Rust is the only mainstream language that delivers both without compromise.

---

## How Every Rust Concept Connects to Your Contract

| Rust concept | Where it appears in the subscription payment contract |
|---|---|
| Data types | Every field in your account: u64 for amount, bool for is_active, i64 for expiry |
| Functions | The four instructions: create_plan, subscribe, collect_payment, cancel |
| Modules | Three modules: plans, delegation, payment |
| Ownership + Borrowing | Every instruction borrows account data — uses it, returns it |
| Structs | The subscription account is a struct |
| Enums | Subscription state: Active, Cancelled, Expired. Error codes. |
| Collections | List of subscribers, map of plan IDs |
| Error handling | Every instruction returns Result<()> — success or a named error |
| Traits | Anchor requires your account struct to implement traits to be read on-chain |
| Generics + Lifetimes | Context<T> — the container holding your accounts per instruction |
| Closures + Iterators | Filtering subscribers, mapping payment amounts |
| Testing | Every security check needs a test before deployment |

---

## What Anchor Is

**Anchor** is the framework most Solana developers use. It wraps the repetitive parts of Solana program development.

- Without Anchor: 50 lines of setup per instruction just to validate accounts
- With Anchor: a few annotations handle that automatically
- Anchor is not a replacement for Rust — it is built on top of it

You learn Rust in Lessons 1–14. In Lesson 15 you see how Anchor wraps it. Knowing the foundation means you understand what Anchor is doing, not just how to use it.

---

## The End Goal

A deployed Solana program where an agent can receive and distribute funds.

- Create a payment plan
- Accept subscriptions from wallets
- Collect payments and distribute to recipients

Everything in this course is a step toward that contract.
