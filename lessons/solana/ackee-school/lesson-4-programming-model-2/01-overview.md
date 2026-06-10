---
title: "Lesson 4 — Programming Model II: PDAs and Cross-Program Invocations"
description: "Program derived addresses and how Solana programs call each other."
---

# Lesson 4 — Programming Model II: PDAs and Cross-Program Invocations

**Source:** Ackee Blockchain Security — School of Solana Season 6, Lesson 4
**URL:** https://www.youtube.com/watch?v=NcSj1t7_ack
**Transcript:** pipeline/transcripts/solana/rust-for-solana/raw/ackee-programming-model-2-pdas-and-cpis.txt

---

## What this lesson covers

Two advanced Solana concepts that appear in nearly every real program: PDAs (Program Derived Addresses) and CPIs (Cross-Program Invocations). Understanding these is required to read and write any non-trivial Anchor program.

---

## Topics covered

- Why regular keypairs are a problem for on-chain data accounts
- What a PDA is: an address with no private key, derived deterministically
- Seeds, bump, and program ID — the three ingredients of a PDA
- The elliptic curve: why PDAs fall "off" it
- How to derive a PDA and find the canonical bump
- Why PDAs can sign Cross-Program Invocations without a private key
- What a CPI is: one program calling another program's instruction
- CPI with and without signer seeds
- The Anchor PDAs and CPI patterns

---

## Key questions this lesson answers

- What is a PDA and how is it different from a regular keypair?
- Why would I use a PDA instead of a regular account address?
- What are seeds and a bump?
- Why does a PDA not have a private key?
- How can a PDA "sign" a CPI if it has no private key?
- What is a CPI and when do I need one?
- How do I call the token program from inside my program?

---

## Pages

- [Synthesis →](./02-synthesis.md)
- [Lesson →](./03-lesson.md)
- [Study Guide →](./04-study-guide.md)
- [Exercise →](./05-exercise.md)
