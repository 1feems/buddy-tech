---
title: "Session 5 — Learning Guide"
description: "Complete this after studying the lesson. Your own words, your own understanding."
---

# Learning Guide — Session 5: Structs, impl Blocks & State Design

> Complete after studying the lesson and watching the recording.

---

# What I Learned

In one sentence, what did this session teach me?

---

# Explain It In Plain English

## Struct

What is a struct? What problem does it solve compared to using separate variables?

## Instance

What is the difference between a struct definition and an instance?

## `impl` Block

What does an `impl` block do? Why do methods live there instead of as standalone functions?

## `self`, `&self`, and `&mut self`

Explain the three ways a method can take the instance. When would you use each one?

## Associated Function

What is an associated function and how is it different from a method? How do you call one?

---

# Mental Model That Clicked

Which analogy helped this make sense — the blank form, the instruction manual, the factory? Or your own image?

---

# The Code I Wrote

Paste a piece of code from the homework — something that used `impl` or `&mut self`.

```rust
// your code
```

What does this code actually do?

**Step-by-Step Execution**

Walk through what happens when this runs.

**What Confused Me**

What was difficult or unclear?

**How I Solved It**

How did I eventually understand it?

---

# Rust + Solana Connection

Answer:
- Where do structs appear in a Solana program?
- What does `#[account]` do to a Rust struct?
- Why does the order of fields in an on-chain struct matter?
- What happens if you add a field to an account struct after deploying?

---

# Production Thinking

Answer:
- What bug does Rust's ownership model prevent when two things try to modify the same struct?
- Why does `&mut self` matter more in a blockchain context than in a typical app?
- Why do Solana programs use `String`-owning structs instead of `&str` references?

---

# What This Unlocks

What can I now understand or build that I could not before?

---

# Can I Teach This?

Explain structs and `impl` blocks to someone who just finished Session 4.

---

# Active Recall Check

- [ ] I can define a struct with named fields and correct types
- [ ] I can create an instance and access fields with dot notation
- [ ] I can write an `impl` block with a method using `&self` and one using `&mut self`
- [ ] I can write an associated function and call it with `::` syntax
- [ ] I understand why the whole instance must be `mut` to change a field
- [ ] I understand the Solana relevance — accounts are structs

**Score:** [ ] / 6

---

# My Question

What is still unclear after this session?

---

# 60-Second Recap

Explain the key ideas from this session out loud — or write a short recap. Cover: what a struct is, what `impl` does, the difference between `&self` and `&mut self`, and why this session matters for Solana.

---

# Rust School Recap

*Fill this in to submit your lesson recap.*

**What I Learned**

Write 3–5 sentences on the main thing this session taught you. Not a list of topics — explain it like you'd say it out loud.

**Code Snippets**

Paste one or two pieces of code you wrote or worked through. Something that made the concept click.

```rust
// your code
```

**Screenshots of Your Work**

Drop any screenshots here — terminal output, Rust Playground results, anything that shows you ran the code.

**Challenges I Faced**

What was hard? What broke? What took longer than expected?

**Small Insights or Takeaways**

What's the one thing from this session you'll remember? Something that surprised you, or finally made sense.

---

# Personal Notes
