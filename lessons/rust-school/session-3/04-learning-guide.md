---
title: "Session 3 — Learning Guide"
description: "Complete this after studying the lesson. Your own words, your own understanding."
---

# Session 3 — Learning Guide

> Fill this in after you've read the lesson and watched the recording. Use your own words — not the lesson's words.

---

## Lesson Feedback

> The lesson page was generated from the transcript. If anything is missing, wrong, or explained better in the recording — flag it here. Share this guide with Claude and say: **"Update Session 3 lesson based on my feedback"**

**Missing from the lesson:**

**Explained differently in the recording:**

**Better analogy or example from class:**

**Anything else to fix:**

---

## What I Learned

*In one sentence, what did this session teach you?*

> 💡 Hint: Ownership is Rust's core idea. What's the single rule that makes it work?

---

## Explain It In Plain English

### Ownership

*Explain what ownership means in Rust — without using the word "ownership."*

> 💡 Hint: What happens to a value when you assign it to a new variable? What happens when its variable goes out of scope?

### Move vs Copy

*Explain the difference between move and copy. When does each happen?*

> 💡 Hint: Think about where the value lives — stack or heap. What makes a `String` different from an `i32` when you pass it to a function?

### Borrowing

*Explain the difference between `&` and `&mut`. When would you use each?*

> 💡 Hint: What does the original variable keep when you borrow? What does the function get? What can it do vs what can it not do?

### Stack vs Heap

*Explain the difference between stack and heap memory in plain English.*

> 💡 Hint: The lesson compared them to a fixed cubby rack vs a storage room. What makes each one suited for different kinds of data?

---

## Mental Model That Clicked

*What analogy made ownership click for you?*

> 💡 Hint: The lesson used car keys and lending notes. Do either of those work for you, or is there a better image?

---

## The Code I Wrote

*Paste a small piece of code from the homework — something that compiled and worked.*

```rust
// your code
```

*What does this code actually do?*

*Step-by-Step Execution: Walk through what happens line by line when this runs.*

---

## What Confused Me

*What was unclear or harder than expected?*

> 💡 Hint: Common sticking points: why can't you have two `&mut` references, what a "value moved here" error actually means, when to clone vs borrow.

---

## How I Solved It

*How did you work through the confusion?*

---

## Rust + Solana Connection

*How does what you learned appear in Solana programs?*

> 💡 Hint:
> - How are accounts passed to a Solana instruction handler — by value or by reference?
> - Why would two mutable references to the same account be dangerous in a Solana program?
> - What would it mean for Solana if Rust had garbage collection pauses?

---

## Production Thinking

*Answer: what class of production bugs does Rust's ownership system prevent?*

> 💡 Hint: Data races, use-after-free, double-free — these are the categories. What would it look like for these to hit production in a language without Rust's guarantees?

---

## What This Unlocks

*What can you now understand or build that you couldn't before?*

> 💡 Hint: Can you now read a function signature with `&` or `&mut` and understand what it means? Can you debug an ownership error instead of panicking?

---

## Can I Teach This?

*Explain borrowing to someone who just finished Session 2.*

> 💡 Hint: They know what variables and functions are. They don't know what ownership is. Start from the car keys analogy — or your own version of it.

---

## Active Recall Check

- [ ] I can explain ownership in one sentence
- [ ] I can explain the difference between move and copy
- [ ] I can explain when to use `&` vs `&mut`
- [ ] I understand the two borrowing rules (no two `&mut`, no mixing `&` and `&mut`)
- [ ] I understand why Rust prevents dangling references

**Score:** [ ] / 5

---

## My Question

*What is still unclear after this session?*

> 💡 Hint: Common questions: "When do I need to clone?", "What are lifetimes actually for?", "Why does Rust say the value was 'moved' when I thought I was just passing it?"

---

## 60-Second Recap

*Explain ownership and borrowing out loud — or write it as a short recap.*

> 💡 Hint: Cover: what ownership is, what happens when you move vs borrow, and what the borrowing rules are. No notes.

---

## Rust School Recap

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

## Personal Notes
