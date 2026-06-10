---
title: "Module 0.1 — What is Solana & Rust: Getting Started"
description: "Synthesis of the Ackee School of Solana intro video. Source for slide decks and explainer content."
source: "Ackee Blockchain Security — School of Solana Season 6, Lesson 1"
transcript: "pipeline/transcripts/solana/rust-for-solana/raw/ackee-intro-to-solana-and-blockchain.txt"
---

# What is Solana & Rust — Getting Started

---

## What is Solana?

Solana is a blockchain — a shared computer that nobody owns and everyone can use.

- Founded by Anatoli Yakovenko in 2017. Main network launched March 2020.
- The token is called **SOL**. The smallest unit is a **lamport** (1 SOL = 1 billion lamports).
- About **1,400 validators** run the network — computers around the world all sharing the same state.
- The network is described as a *decentralized globally synchronized state machine* — every validator holds the same data, updated in real time.

---

## Why Solana is Fast

- **800 true transactions per second** (non-vote transactions — real user activity)
- **400ms block time** — a new block every 0.4 seconds (Bitcoin: 10 minutes)
- **12 seconds to finality** — after 12 seconds, a transaction is permanent

---

## Three Networks

| Network | What it's for |
|---|---|
| Mainnet | Real money. Real programs. Production. |
| Devnet | Free fake SOL. Where developers build and test. |
| Testnet | Where Solana tests new features before mainnet. |

You build on devnet. You deploy to mainnet when you're ready.

---

## How Solana Programs Work

On Solana, smart contracts are called **programs**. They are written in Rust and deployed to the network.

- A program lives at a fixed address on the blockchain
- Anyone can call it by sending a transaction
- The program runs the same way on every validator
- Programs define **instructions** — the actions users can take

When you send a transaction, you are calling an instruction in a program. That instruction runs your Rust code. The state updates across the whole network.

---

## Why Rust?

Solana chose Rust as the language for writing programs because:
- Rust is as fast as C — no background processes slowing it down
- Rust catches bugs before your code runs — no silent failures in production
- On a network handling real money, you need a language that refuses to compile unsafe code

---

## The Development Workflow

1. Write your program in Rust
2. Test it locally
3. Deploy to devnet — test with real transactions, free SOL
4. Deploy to mainnet — live on the network

This is the workflow for every Solana developer.
