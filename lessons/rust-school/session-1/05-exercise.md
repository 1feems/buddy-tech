---
title: "Session 1 — Exercise"
description: "Reflection exercise to confirm you understand why Rust exists and what makes it different."
---

# Session 1 — Exercise

---

## Before You Start

**Concept you are practising:** Why Rust is strict — and why that strictness is a feature, not a flaw

**What you need:**
- This page and the lesson page open
- A notes app or a piece of paper

**This exercise should take:** 10–15 minutes

---

## What you're building

There is no code in Session 1 — the session is about ideas. This exercise checks whether those ideas landed. You will answer four questions in your own words, without looking at the lesson.

---

## Steps

Answer each question below in 2–3 sentences. Use plain English — no jargon unless you can explain what the jargon means.

**1. Why does Rust have a strict compiler?**

Write your answer here before checking. Think: what kinds of problems is it catching, and when does it catch them?
Rust has a strict compiler so it can catch certain mistakes before the program runs. It checks for problems like unsafe memory use, wrong types, invalid access, and some concurrency issues while the code is being built. This strictness helps stop bugs early instead of letting them show up later in production.



---

**2. What is the difference between a compile-time error and a runtime error? Why does Rust prefer compile-time?**

Think about when each type of error shows up and what it costs to fix it.
A compile-time error happens before the program runs, when the compiler is checking or building the code. A runtime error happens while the program is already running. Rust prefers compile-time errors because they are cheaper and safer to fix early, before users, money, or production systems are affected.


---

**3. What is concurrency, and why does it cause bugs in most languages?**

You do not need to explain how Rust solves it yet — just explain the problem it is solving.
Concurrency means multiple things are happening at the same time. Bugs can happen when two parts of a program try to read or change the same data at once, causing unpredictable results. These bugs are hard because the program might work sometimes and fail only under certain timing or real-world conditions.


---

**4. Why does Solana use Rust for smart contracts instead of a language like Python or JavaScript?**

Think about what happens when a bug slips into a smart contract.
Solana uses Rust because smart contracts handle real value like money, tokens, and account data, so bugs can be expensive or hard to undo. Rust is fast and gives developers low-level control, while also catching certain safety problems before the program runs. Python and JavaScript are easier to start with, but they do not provide the same kind of compile-time safety and performance that Solana needs.

---

After writing your answers, re-read the **Why This Matters**, **Key Concepts**, and **Why Solana Uses Rust** sections on the lesson page and compare.

---

## What success looks like

You do not have a terminal output to check here. Success looks like:

- Your answers use your own words, not copied sentences from the lesson
- You can explain the compiler's role without saying "because Rust is strict" — describe what the compiler is actually doing
- You can explain the Solana connection without looking at the lesson

---

## Outcome Check

You are ready to move on to Session 2 when you can check all three:

- [ ] I can explain in plain English why Rust catches bugs at compile time instead of runtime
- [ ] I can describe what a concurrency bug is and why it is hard to catch in most languages
- [ ] I can explain why smart contracts are a particularly high-stakes place to have memory bugs

If you cannot check all three — re-read the **Core Concept** and **Key Concepts** sections on the lesson page before moving on.
