---
title: "Lesson 5 Synthesis — Ownership and Borrowing"
description: "How Rust's ownership model works and why it matters for writing Solana programs."
---

# Lesson 5 Synthesis — Ownership and Borrowing

---

## The core idea

Every value in Rust has exactly one owner. When the owner goes out of scope, the value is dropped — memory freed, no garbage collector needed.

You can lend a value out temporarily (**borrowing**) without transferring ownership. There are two kinds of borrow:

- `&T` — read-only borrow. Multiple read borrows can exist at the same time.
- `&mut T` — mutable borrow. Only one mutable borrow can exist at a time. No read borrows allowed while a mutable borrow is active.

The compiler enforces these rules. If you break them, it is a compile error, not a runtime crash.

---

## Why it matters for your subscription contract

| Situation | What Rust enforces |
|---|---|
| Your program reads account data | `&Account` — borrow to read, no copy made |
| Your program updates account state | `&mut Account` — mutable borrow, only one at a time |
| Two instructions try to write the same account | Compiler prevents it — can't have two mutable borrows |
| Payment amount passed to a function | Rust moves or copies it — you know exactly where the value lives |

In Anchor, when you annotate an account with `#[account(mut)]`, you are requesting a mutable borrow. If you forget `mut`, the compiler rejects your attempt to modify the account.

---

## Key terms

| Term | What it means |
|---|---|
| **Owner** | The variable that is responsible for a value — when it goes out of scope, the value is freed |
| **Move** | Transferring ownership to a new variable — the old one can no longer be used |
| **Borrow** (`&T`) | A temporary read-only reference — many can exist at once |
| **Mutable borrow** (`&mut T`) | A temporary write reference — only one allowed at a time |
| **Lifetime** | How long a reference is valid — the compiler tracks this automatically |
| **Copy** | Types like integers that are duplicated instead of moved — both variables are valid after assignment |

---

## The rule in one sentence

At any moment, a value can have **many readers** or **one writer** — never both.

This eliminates a whole category of bugs: you cannot accidentally read data while something else is modifying it. In a payment program, this matters enormously.

---

## Where to study this

Full content is in **Ackee School Lesson 2 — Rust 101**:

→ `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md`

Study the ownership section there. This overview exists so you can find the topic in the 15-lesson map.
