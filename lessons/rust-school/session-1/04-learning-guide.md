---
title: "Session 1 — Learning Guide"
description: "Complete this after studying the lesson. Your own words, your own understanding."
---

# Session 1 — Learning Guide

> Fill this in after you've read the lesson and watched the recording. Use your own words — not the lesson's words.


---

## Lesson Feedback

> The lesson page was generated from the transcript. If anything is missing, wrong, or explained better in the recording — flag it here. Share this guide with Claude and say: **"Update Session 1 lesson based on my feedback"**

**Missing from the lesson:**
The lesson could explain more clearly when the compiler actually runs. I was not sure if the compiler checks code while I am writing, when I build it, or only when the program runs. It helped to learn that commands like cargo check, cargo build, and cargo run are what trigger the compiler.

**Explained differently in the recording:**
Nothing specific from the recording stood out yet. The main idea became clearer through discussion: Rust does not catch every possible bug, but it catches certain important mistakes before the program runs.

**Better analogy or example from class:**
The strict code reviewer analogy helped. I also liked thinking of the compiler as someone who says, “you cannot proceed until this issue is fixed,” before the code gets deployed.

**Anything else to fix:**
The lesson could make the Solana vs Ethereum comparison clearer. Both blockchains care about safety, but Ethereum mostly uses Solidity because of the EVM, while Solana uses Rust because of its performance model and runtime. Rust is useful for Solana, but it does not automatically make every smart contract safe.

---

## What I Learned

*In one sentence, what did this session teach you?*

> 💡 Hint: Think about the core reason Rust exists. What problem does it solve that other languages don't handle as well?
> I learned that Rust has a strict compiler that acts like a code reviewer, catching certain mistakes before the program runs instead of letting them become problems later.
> Rust is a programming language that is strict before your program runs.

Rust makes you fix certain problems before the program is allowed to run.

 Rust sees a dangerous pattern, it refuses to run the program.

That is why beginners often feel like Rust is “fighting them.” But really, Rust is saying:

Fix this now, while it is cheap and easy,
instead of finding it later when the program is live.

Compile time = before the program starts
Runtime = while the program is running

Rust does not magically make smart contracts safe. It helps prevent certain kinds of bugs, especially memory and concurrency-related bugs. But Solana programs can still have logic bugs, bad account checks, bad authority checks, bad math, or broken economic assumptions.

> 
---

## Explain It In Plain English

### The Compiler as a Safety Tool

*Explain what Rust's compiler does that's different from other languages.*

> 💡 Hint: What happens to bugs in other languages at runtime? What does Rust do to them instead?

A compiler is the tool that turns your Rust code into a real program your computer can run. In Rust, the compiler is more than a translator. It is also like a strict reviewer. It checks things like:

Are you using data safely?
Are two parts of the program trying to change the same thing at once?
Are you accessing something that no longer exists?
Could this cause weird memory bugs later?

### Why Rust for Solana

*Why would a blockchain platform choose Rust specifically?*

> 💡 Hint: Think about what's at stake in smart contracts — money, irreversibility, no easy patches.
So Solana uses Rust because Rust helps catch dangerous mistakes before the program ever gets deployed.

Solana: Uses Rust because Solana programs are closer to high-performance systems code.
Solana tries to prevent mistakes with: Rust compiler checks ownership and borrowing memory safety strong typing account validation patterns audits

---

## Mental Model That Clicked

*What analogy helped this make sense for you?*

> 💡 Hint: The lesson compared the compiler to a strict code reviewer. Does that resonate? Or do you have a better image?

---

## What Confused Me

*What was unclear or harder to grasp than expected?*

> 💡 Hint: It's OK if "all of it" is the answer here. Write down the specific thing that felt most uncertain.

---

## How I Solved It

*How did you work through the confusion?*

> 💡 Hint: Re-read a section, looked something up, asked a question — any of these count.

---

## Rust + Solana Connection

*How does what you learned in this session connect to Solana programs?*

> 💡 Hint: Think about what Solana programs handle (money, tokens, transactions) and why compile-time safety matters there more than in a typical web app.

---

## Production Thinking

*Why do engineers care about catching bugs at compile time rather than runtime?*

> 💡 Hint: Compare the cost of fixing a bug during development vs. after deployment in a production system handling real funds.

---

## What This Unlocks

*What can you now understand or build that you couldn't before?*

> 💡 Hint: Even if the answer is "I understand why Rust exists," that's real. Write it down.

---

## Can I Teach This?

*Explain this session's core idea like you're teaching a complete beginner.*

> 💡 Hint: Try starting with "Rust is different from other languages because..." Keep it to 3–4 sentences.

---

## Active Recall Check

- [ ] I can explain why Rust exists without saying "memory safety"
- [ ] I can describe what the compiler does differently in Rust
- [ ] I can explain the connection between Rust and Solana
- [ ] I understand what "compile time vs runtime" means
- [ ] I can explain why the compiler strictness is a feature, not a bug

**Score:** [ ] / 5

---

## My Question

*What is still unclear after going through this session?*

> 💡 Hint: Write the specific thing you'd ask if you had 60 seconds with the instructor.

Why does solana use rust and ethereum doesnt
> Ethereum:Uses Solidity because the EVM was designed around smart-contract-specific languages.
> Ethereum tries to prevent mistakes with: Solidity compiler checks, audits, formal verification
security tools, EVM constraints, battle-tested standards


---

## 60-Second Recap

*Explain this session out loud — or write it as if you were recording a short video recap.*

> 💡 Hint: Pretend someone asked "what did you learn today?" Don't look at your notes.

---

## Rust School Recap

*Fill this in to submit your lesson recap.*

**What I Learned**

Write 3–5 sentences on the main thing this session taught you. Not a list of topics — explain it like you'd say it out loud.
I learned that Rust has a strict compiler that acts like a code reviewer, catching certain mistakes before the program runs instead of letting them become problems later.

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
Rust is strict before your program runs.

Rust makes you fix certain problems before the program is allowed to run.

If Rust sees a dangerous pattern, it refuses to run the program.

Beginners often feel like Rust is fighting them, but really Rust is saying: fix this now, while it is cheap and easy, instead of finding it later when the program is live.

Compile time = before the program starts.
Runtime = while the program is running.

Rust does not magically make smart contracts safe. It helps prevent certain kinds of bugs, especially memory and concurrency-related bugs. Solana programs can still have logic bugs, bad account checks, bad authority checks, bad math, or broken economic assumptions.

