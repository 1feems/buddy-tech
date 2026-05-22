---
title: "Session 1 — Synthesis"
description: "What was covered in Session 1 — read this instead of rewatching the recording."
---

# Session 1 — Synthesis

**Recording:** [Loom folder](https://www.loom.com/share/folder/69cc455474cf45c891d4d43dd25a0143)

---

## Overview

What was covered in this session — quick version. Read this instead of watching the recording.

- The instructor introduced Rust School and explained the goal: take beginners from zero to building something real in Rust
- Rust is popular because it runs at C++-level speed while preventing a whole class of crashes and memory bugs
- Rust handles concurrency well — multiple things can run at the same time without the data corruption bugs that affect other languages
- The compiler feels strict on day one. That strictness is intentional — it is catching problems before they reach production, not blocking you randomly
- Solana smart contracts are written in Rust because bugs in smart contracts handle real money and cannot be patched easily after deployment

**Homework:** None assigned this session.

---

## Summary

The session opened with the instructor framing the big question: why does a new language need to exist when we already have so many? The answer came down to two problems that most languages have never fully solved — memory bugs and concurrency bugs. Languages like C and C++ give you control but let you shoot yourself in the foot. Garbage-collected languages like Python or JavaScript add safety but trade away performance. Rust was built to have both: the speed of C with the safety guarantees of a managed language.

The instructor walked through what makes Rust's compiler unusual. In most languages, your code compiles and runs — and you find out about bugs when users hit them. Rust works differently. The compiler enforces a set of rules about how memory is used and how data is shared between concurrent processes. If your code breaks those rules, it does not compile. This shifts error discovery from production to development. The instructor's framing: the compiler is not blocking you, it is catching real problems before they can do damage.

Concurrency got particular attention. The instructor explained that when multiple parts of a program run at the same time — threads, async operations, parallel processes — they can accidentally write to the same memory at the same moment, producing unpredictable results that only appear under specific timing conditions. These bugs are famously hard to reproduce and debug. Rust's ownership model makes this entire class of bug structurally impossible to write.

The session closed by connecting all of this to Solana. Smart contracts handle real money. A bug in a deployed contract is not embarrassing — it can be irreversible and costly. Solana chose Rust specifically because its compile-time guarantees mean a large category of dangerous bugs cannot make it to deployment. This session was the "why." Everything from Session 2 onward is the "how."

---

## The big idea

Rust solves a problem most languages ignore: code that works in development but breaks in production under real conditions. The compiler enforces rules about memory and concurrency at compile time, before your program ever runs. That strictness is the feature, not the obstacle.

---

## Key concepts covered

### The compiler as a safety enforcer

The Rust compiler checks your code for an entire class of bugs — memory errors, data races, invalid access — before turning it into something the machine can run. If it finds a problem, it refuses to compile. This shifts error discovery from "when users hit it in production" to "when you're writing the code."

Think of it as a strict reviewer who won't sign off until every potential problem is resolved.

### Why concurrency causes bugs

Concurrency means multiple things happening at the same time. In most languages, two parts of a program can accidentally read and write the same piece of memory at once — causing unpredictable results that only appear under specific timing conditions in production. Rust's ownership rules make this class of bug impossible to write.

### Why Solana uses Rust

Solana smart contracts handle real money and tokens. A bug in a smart contract is not just embarrassing — it can be irreversible and costly. Rust's compile-time checks mean a whole class of those bugs cannot make it to deployment.

---

## Q&A from students

**Q: Why is everyone suddenly talking about Rust?**

A: Three main reasons. It runs at the same speed as C++. It avoids random crashes caused by memory bugs that affect languages like C and C++. And it handles concurrency safely — multiple things running at once without the bugs that usually come with that. That combination is rare, which is why it spread fast across systems programming and blockchain.

---

## Moments worth remembering

- "Rust is not blocking you randomly — it is preventing unsafe or buggy code."
- Real-world code often works locally, then breaks after deployment when real users interact with it. Concurrency makes this harder.
- The core problem is not just writing code. The problem is writing code that stays correct under real-world conditions.

---

## Connections

Session 1 is the **why**. Everything from Session 2 onward is the **how**. If the compiler gives you an error in a future session, come back to this idea: the error is not an obstacle — it is catching a real problem before it reaches production.
