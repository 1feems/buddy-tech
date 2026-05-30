---
title: "Lesson 2 — Functions"
description: "How to write reusable functions in Rust — inputs, outputs, and the return arrow."
---

# Lesson 2 — Functions

**Recording:** https://www.youtube.com/watch?v=io7MSlvYyWg&t=1145s
**Instructor:** Trevor Sullivan
**Course:** Learning Rust for Solana

---

## What this video covers

This video covers how to define and call functions in Rust. Trevor walks through how to give a function input parameters with types, how to return a value using the `->` syntax, how to use the `format!` macro to build strings, and how to capture what a function gives back. He also shows the `#[allow(dead_code)]` attribute so you can write functions without Rust warning you they're unused.

By the end you will know how to write a function that takes values in and sends a value back out — the exact same structure used in every Solana instruction handler.

---

## Terms you will learn

- **Function** — a named block of code you can call from anywhere in your program
- **Parameter** — a typed input slot a function declares: `first: &str`
- **Argument** — the actual value you pass in when you call the function: `"Shane"`
- **Return type** — the type of value a function sends back, declared with `->`
- **`fn`** — the keyword that starts every function definition
- **`format!`** — a macro that builds a new `String` from a template
- **`return`** — the keyword that sends a value back to the caller
- **`#[allow(dead_code)]`** — an attribute that tells Rust to stop warning about unused code

---

## Key questions this video answers

- How do I create a function that takes inputs and gives back an output?
- What is the difference between a parameter and an argument?
- How do I tell Rust what type a function returns?
- What does `->` mean in a function signature?
- What does `format!` do and how is it different from `println!`?
- How do I use the value a function returns?
- What is `#[allow(dead_code)]` and when do I need it?

---

## Pages

- [Synthesis →](./02-synthesis.md)
- [Lesson →](./03-lesson.md)
- [Study Guide →](./04-study-guide.md)
- [Exercise →](./05-exercise.md)
