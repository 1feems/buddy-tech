---
title: "Lesson 3 — Basic Modules"
description: "How to split Rust code across files using modules — so main.rs does not become one giant pile."
---

# Lesson 3 — Basic Modules

**Recording:** https://www.youtube.com/watch?v=io7MSlvYyWg&t=1145s
**Instructor:** Trevor Sullivan
**Course:** Learning Rust for Solana
**Note:** This lesson covers the modules section of Trevor's "Rust Functions and Modules" video, starting at approximately 9:36.

---

## What this video covers

This video covers how to move functions out of `main.rs` and into a separate file using Rust's module system. Trevor shows how to create a second source file (`helpers.rs`), declare it as a module in `main.rs` using `pub mod helpers;`, and call functions from that module using the `helpers::function_name()` path syntax.

He also shows that functions in a module are private by default — you have to write `pub fn` to make them callable from outside the module. Finally, he demonstrates creating a child module inside a parent module to further organise code.

By the end you will know how to spread your Rust program across multiple files without breaking it — the same organisation pattern used in every Anchor program.

---

## Terms you will learn

- **Module** — a named container for functions and other code — keeps related things together
- **`mod`** — the keyword that declares a module
- **`pub mod`** — declares a module that is visible and usable from outside the current file
- **`pub fn`** — makes a function visible and callable from outside its module
- **Private by default** — Rust hides everything in a module unless you write `pub`
- **Path** — the address used to find a function in a module: `module_name::function_name`
- **`::` (double colon)** — the separator in a module path
- **Child module** — a module declared inside another module
- **`mod` file declaration** — writing `pub mod helpers;` in `main.rs` tells Rust to look for `helpers.rs`

---

## Key questions this video answers

- How do I move a function into a separate file so `main.rs` stays readable?
- How do I tell Rust that a separate `.rs` file is part of my project?
- Why does Rust say my function is "private" when it is clearly in my project?
- What does `helpers::get_full_name()` mean — what are those two colons?
- How do I create a module inside another module?
- What does the error "unresolved module" mean?

---

## Pages

- [Synthesis →](./02-synthesis.md)
- [Lesson →](./03-lesson.md)
- [Study Guide →](./04-study-guide.md)
- [Exercise →](./05-exercise.md)
