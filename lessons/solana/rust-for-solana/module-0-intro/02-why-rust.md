---
title: "Module 0.2 — Why Rust"
description: "Content synthesis from the Why Rust 2025 video. Full content pulled from transcript for slide decks and video assets."
source: "Why Rust in 2025 — YouTube"
url: "https://www.youtube.com/watch?v=meEXag1XCFw"
transcript: "pipeline/transcripts/solana/rust-for-solana/raw/why-rust-2025-overview.txt"
---

# Why Rust

---

## The Problem Every Language Has

In C and C++, you can do this:

```
pointer = malloc(...)   // create memory
free(pointer)           // delete it
use(pointer)            // use it again anyway
```

This compiles fine. It runs sometimes. It crashes or corrupts data other times. It is a security vulnerability waiting to happen.

**70% of Microsoft security bugs come from memory safety issues exactly like this.**

Languages like Java and Python solve this with a **garbage collector** — a background process that tracks what memory is still needed and cleans up the rest automatically. That works, but it costs performance and causes unpredictable pauses.

Discord had a service written in Go. The garbage collector would freeze it for **2 full minutes** at a time. Users saw Discord hang. There was no quick fix — that is the nature of garbage collection pauses.

---

## What Rust Does

Rust promises something that sounds impossible: **memory safety without a garbage collector.**

It does this with the **borrow checker** — a part of the Rust compiler that tracks every piece of data in your program.

Here is the same example in Rust:

```rust
let b = Box::new(5);   // create it
drop(b);               // drop it
println!("{}", b);     // try to use it
```

This does not compile. The compiler catches the bug before your code ever runs. No runtime crash. No security hole. It simply refuses to build.

**The result:** As fast as C. As safe as Java. No background process managing memory. No surprise pauses.

---

## How Rust Compares to Other Languages

| Language | Speed | Memory Safety | Complexity |
|---|---|---|---|
| C | Fastest | Manual — bugs are your problem | Low syntax, high risk |
| C++ | Very fast | Manual + modern helpers | Very high — 6 ways to do everything |
| Go | Fast | Garbage collected | Simple, but less control |
| Zig | Very fast | Manual + compile-time checks | Low-level, tiny ecosystem |
| **Rust** | **Fastest** | **Compiler-enforced at compile time** | **Steep learning curve, no runtime cost** |

Go strips away complexity for simplicity, but you lose low-level control. Zig is like C with better tooling but has been in beta for 8–9 years with a tiny ecosystem. Rust sits in a unique spot: C-level performance, compiler-enforced safety, no compromises at runtime.

---

## Real Success Stories

**Discord** — Go service had 2-minute garbage collection freezes. Users saw Discord hang. Rewrote in Rust. **Freezes eliminated. 10x performance improvement.**

**Dropbox** — Spent 4 years rewriting their entire desktop sync engine in Rust. Handling hundreds of billions of files. Their words: *"Rust has been a force multiplier for our team."*

**Microsoft** — Azure CTO said: *"It's time to halt starting any new projects in C or C++."* Microsoft rewrote 152,000 lines of Windows font rendering code in Rust. **5–15% performance improvement. The 70% of security vulnerabilities from memory errors went to zero.**

**AWS** — Built Firecracker (the infrastructure behind serverless computing) in Rust.

**CLI tools** — ripgrep, fd, bat, exa — all written in Rust. Searching through a massive codebase in milliseconds instead of seconds. Developers are switching their entire toolchains.

---

## What It Feels Like to Write Rust

The learning curve is real. Here is what actually happens:

You create a vector. You get a reference to the first element. You try to push another element. The compiler says no — you cannot modify the vector while you have a reference to its contents.

This feels wrong at first. The code seems reasonable. But the compiler is right — if the vector grows and moves in memory, your reference would point to garbage. The compiler is catching a real bug before it becomes your problem at 2am.

Most people say it takes **3 to 6 months to get comfortable with the borrow checker.**

One developer put it this way: *"I've seen junior devs excel at Rust with no prior training, and senior engineers struggle for weeks or give up entirely. It's not about intelligence or programming experience. It's whether your brain clicks with Rust's way of thinking."*

The Rust compiler error messages actually help. They tell you what went wrong and suggest a fix. Cargo (the build tool) just works. The tooling is excellent.

The trade-off: compilation times are slow. 15–20 seconds for small projects. Coming from hot-reload environments, this breaks your workflow at first.

---

## When Not to Use Rust

Even strong Rust advocates choose other languages sometimes.

**The TypeScript team** tried to port TypeScript to Rust. They gave up and used Go instead. Why? It would have taken many years. Every approach required large amounts of unsafe Rust code or custom garbage collection. Porting to Go took about a year.

Their lead developer said: *"Rust succeeds wildly at its design goals. But being straightforward to port to from this particular Java codebase is very rationally not one of its design goals."*

Rust is the wrong choice for:
- Rapid prototyping where speed to market matters most
- Teams with tight deadlines who can't absorb a 3–6 month learning curve
- Projects with heavy legacy system integration

---

## Why Rust Is Worth It For This Course

You are learning Rust to write programs that handle money on a blockchain.

- You cannot patch a deployed Solana program the way you patch a web app
- A memory bug in your contract is not a crashed app — it is a drained wallet
- The borrow checker is not an obstacle — it is what makes your contract trustworthy

*"I would take the borrow checker all day long over debugging crashes later."*

Rust is the most admired programming language for a reason. The hype is real — and for financial programs on a public blockchain, it is exactly the right tool.
