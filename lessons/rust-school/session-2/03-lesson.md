---
title: "Session 2 — Rust Basics"
description: "Variables, data types, functions, and loops — the building blocks of every Rust program."
---

# Session 2 — Rust Basics

**Type:** Language fundamentals
**Code Level:** Beginner — writing and running basic Rust programs

---

## Overview

Learn the foundational concepts of Rust programming including variables, mutability, data types, functions, conditionals, and loops. This lesson introduces how Rust handles data safely and why immutability is a core part of the language.

> **Recording:** https://drive.google.com/file/d/1jWbTlXqF8Z_VzeLJGISgqRaxj_aFt4dx/view?usp=sharing

---

## Why This Matters

Every Rust program — including every Solana smart contract — is built from these four ideas: variables hold data, types tell Rust what kind of data is allowed, functions organize logic into reusable pieces, and loops automate repetitive work.

Getting these solid now means everything in Sessions 3 and 4 builds on something you already understand.

**Rust relevance:** Immutability by default is a language-level design decision. It prevents an entire class of bugs where data changes unexpectedly.

**Solana relevance:** Every Solana instruction handler is a function. Account data is typed. Iterating over accounts uses loops. These aren't abstract — they show up in every Solana program you'll read or write.

---

## Core Concept

Rust makes you be **explicit about change.** Variables are immutable by default. If something can change, you have to say so with `mut`. If something never changes, you declare it `const`. Types are not optional — Rust needs to know exactly what kind of value is in every variable.

This explicitness is what lets the compiler catch mistakes before they run.

---

## Mental Model

Think of types as **containers with rules about what fits.**

A `u64` container only accepts positive whole numbers. Try to put a negative number in — Rust stops you at compile time, not after deployment. A `bool` container only holds `true` or `false`. A `String` container holds text you can change.

The container analogy also works for `mut`: without `mut`, the container is sealed after you put something in. Add `mut` and you're allowed to swap the contents.

---

## Key Concepts

### Variables and Mutability

Variables are named containers for values. In Rust, they're immutable by default — once assigned, the value can't change unless you add `mut`.

This isn't a limitation. It's a guarantee: if you see a variable without `mut`, you know its value won't change anywhere in the program.

### Constants

Constants are values that **never** change. They're declared with `const` instead of `let`, require a type annotation, and by convention are written in uppercase.

Key difference from `let`: constants can't be `mut` — ever.

### Shadowing

Shadowing means declaring a new variable with the same name as an existing one. The new variable hides the old one. This is different from mutating — you're creating a new binding, not changing the original.

Useful when you want to transform a value while keeping the same name.

### Data Types

Rust needs to know the type of every value. Common types:

| Type | What it holds | Example use |
|---|---|---|
| `i32` | Signed integer (can be negative) | Scores, offsets |
| `u64` | Unsigned integer (always positive) | SOL amounts in lamports |
| `bool` | true or false | Flags, conditions |
| `char` | A single character | Letters |
| `&str` | Borrowed text slice — fixed | Fixed labels, string literals |
| `String` | Owned, growable text | Dynamic text |

### Functions

Functions are named, reusable blocks of code. They can take inputs (parameters) and return an output. In Rust, the return type is declared with `->`, and the last expression in a function is returned automatically — no `return` keyword needed.

### Control Flow

`if`, `else`, and `else if` let your program choose different paths. Conditions in Rust must be `bool` — unlike some languages, Rust won't convert a non-boolean to true or false for you.

### Loops

Three kinds:

- `for` — iterate over a range or collection, stops automatically
- `while` — repeat while a condition is true
- `loop` — run forever until `break`

---

## Syntax Breakdown

```rust
// Variables
let balance = 1000;           // immutable
let mut balance = 1000;       // mutable
balance = 1500;               // only works because of mut

// Constant
const MAX_SUPPLY: u64 = 1_000_000;

// Shadowing
let a = 10;
let a = 12;   // new binding, hides the old one

// Function with parameter and return value
fn add(a: i32, b: i32) -> i32 {
    a + b   // last expression — no semicolon, this is the return value
}

// Control flow
let age = 18;
if age >= 18 {
    println!("adult");
} else {
    println!("minor");
}

// For loop — range
for i in 1..=5 {
    println!("{}", i);   // prints 1, 2, 3, 4, 5
}

// While loop
let mut count = 1;
while count <= 5 {
    println!("{}", count);
    count += 1;
}

// Infinite loop with break
loop {
    println!("running");
    break;
}
```

---

## Step-by-Step Walkthrough

Tracing what happens when `add(2, 3)` runs:

1. Rust sees `add(2, 3)` — looks up the function definition
2. Assigns `a = 2`, `b = 3` inside the function's scope
3. Evaluates `a + b` → `5`
4. No semicolon on the last line → this is the return value
5. `5` is returned to the caller

---

## Important Rules

- Variables are immutable by default — `mut` is required to change them
- `const` always requires a type annotation — Rust won't infer it
- Function return type must be declared with `->` if the function returns a value
- Range `1..5` stops before 5; `1..=5` includes 5
- `loop` runs forever — always pair it with a `break` condition

---

## Common Mistakes

**Forgetting `mut`:**
```rust
let balance = 1000;
balance = 1500;   // ❌ compiler error: cannot assign twice to immutable variable
```

**Wrong integer type:**
```rust
let lamports: i32 = 1_000_000;  // ❌ SOL amounts should be u64 — i32 can go negative
let lamports: u64 = 1_000_000;  // ✅
```

**Missing return type:**
```rust
fn add(a: i32, b: i32) {   // ❌ forgot -> i32
    a + b
}
```

**Semicolon on return:**
```rust
fn add(a: i32, b: i32) -> i32 {
    a + b;   // ❌ semicolon turns expression into a statement — returns () not i32
}
```

---

## Rust + Solana Engineering Relevance

- **`u64` for lamports** — SOL amounts are stored as lamports (1 SOL = 1,000,000,000 lamports). Using `i32` could allow negative balances. Using `u64` makes that impossible.
- **Functions = instruction handlers** — Every Solana instruction is processed by a function. Getting comfortable with typed function signatures now makes reading Anchor program code much easier.
- **Loops = account iteration** — Solana programs often iterate over a list of accounts passed to an instruction. Those loops use the same patterns you're building here.

---

## Production Engineering Insight

Immutability by default is not just a style preference — it's a guarantee. In a large codebase, when you see a `let` without `mut`, you know that value doesn't change anywhere. That makes code dramatically easier to reason about and audit, which matters in production systems handling money.

---

## Mini Exercise

Write a function called `print_balance` that takes a `u64` and prints it. Call it inside a `for` loop that runs three times.

Expected output:
```
Balance: 1000
Balance: 1000
Balance: 1000
```

---

## Solana Reflection

A Solana instruction handler receives a set of accounts. Each account has a balance stored as `u64` lamports. Why would using `i32` for that balance be dangerous, even if the number always happens to be positive in your tests?

---

## Key Takeaways

- Rust variables are immutable by default — use `mut` when a value needs to change
- Types describe what kind of value is allowed — the compiler enforces this before anything runs
- Functions organize reusable logic and can return typed values
- `u64` is the correct type for SOL amounts — it can't go negative
- Loop choice matters: `for` for known ranges, `while` for conditions, `loop` for manual control

---

## Vocabulary

| Term | Meaning |
|---|---|
| Immutable | Cannot be changed after it's set |
| Mutable | Can be changed — requires `mut` in Rust |
| Type annotation | Telling Rust what type a variable holds, e.g. `: u64` |
| Parameter | An input a function accepts |
| Return value | The output a function produces |
| Shadowing | Declaring a new variable with the same name, hiding the old one |
| Lamport | The smallest unit of SOL — 1 SOL = 1,000,000,000 lamports |

---

## Connection to Future Lessons

- **Session 3** — Ownership and borrowing build directly on variables. Understanding `mut` now makes `&mut` make sense later.
- **Session 4** — Data types expand to collections (`Vec`, `HashMap`) and error types (`Option`, `Result`).
