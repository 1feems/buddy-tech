---
title: "Lesson 3 — Programming Model I: Programs, Accounts, Transactions"
description: "How Solana actually works — the three core concepts every developer must understand."
---

# Lesson 3 — Programming Model I: Programs, Accounts, Transactions

**Source:** Ackee Blockchain Security — School of Solana Season 6, Lesson 3
**URL:** https://www.youtube.com/watch?v=SgpyL2coaPA
**Transcript:** pipeline/transcripts/solana/rust-for-solana/raw/ackee-programming-model-1-programs-accounts-transactions.txt

---

## What this lesson covers

The Solana programming model — how apps, users, programs, accounts, and transactions all connect. This is the mental model you need before writing a single line of Anchor code.

---

## Topics covered

- The full flow: user → app → transaction → instruction → program → account update
- Programs: stateless, entry point, deployed on validators
- Accounts: everything on Solana is an account — the key-value model
- Account structure: data, executable flag, lamports, owner
- Rent and rent exemption — paying to store data on-chain
- Types of accounts: wallet accounts, data accounts, program accounts, native programs
- The system program — what it is and why it matters
- Transactions: sequential instructions, atomicity, rollback on failure
- TypeScript hands-on: creating and sending a transfer transaction
- Anchor hands-on: initializing your first Anchor program

---

## Key questions this lesson answers

- What is a Solana program and how is it different from a smart contract?
- Why are programs stateless and where does data actually live?
- What is an account and what fields does it contain?
- What is rent and what does "rent exempt" mean?
- Who can modify an account's data?
- What is the system program and what does it own?
- What happens if one instruction in a transaction fails?
- How do I create and send a transaction in TypeScript?

---

## Pages

- [Synthesis →](./02-synthesis.md)
- [Lesson →](./03-lesson.md)
- [Study Guide →](./04-study-guide.md)
- [Exercise →](./05-exercise.md)
