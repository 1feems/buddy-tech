---
title: "Session 2 — Synthesis"
description: "What was covered in Session 2 — read this instead of rewatching the recording."
---

# Session 2 — Synthesis

**Recording:** [Google Drive](https://drive.google.com/file/d/1jWbTlXqF8Z_VzeLJGISgqRaxj_aFt4dx/view?usp=sharing)

---

## Overview

What was covered in this session — quick version. Read this instead of watching the recording.

- Variables are containers for values. In Rust they are immutable by default — you have to say `mut` if the value needs to change
- Constants (`const`) are always immutable and always need a type annotation. Shadowing lets you reuse a variable name by creating a new binding
- Rust has strict data types: `i32`/`i64` for signed integers, `u64` for values that can never be negative (like lamport balances), `bool`, `char`, `String`, and `&str`
- Functions take typed parameters and return typed values. The last expression in a function is the return value — no `return` keyword needed, and no semicolon on that line
- Control flow: `if`/`else if`/`else` for conditions, `for` for ranges, `while` for conditions, `loop` for infinite loops with `break`

**Homework:** Practice loop patterns — try nested `for` loops and print star or diamond patterns.

---

## Summary

The session started with variables — the most basic building block of any program. The instructor introduced Rust's immutability-by-default rule: when you create a variable with `let`, it cannot change. If you need it to change, you have to explicitly say `mut`. The instructor's analogy: a glass is the variable, the water is the value. The point of immutability by default is not restriction — it is a guarantee. When you read a variable and it has no `mut`, you know nothing can change it from somewhere else in the code.

From there, the session moved into data types. Rust requires every variable to have a type, though it can often infer it. The instructor went through the most important ones: `i32` and `i64` for signed integers (can be negative), `u64` for unsigned integers (never negative — this is what you use for SOL balances and lamport amounts), `bool` for true/false flags, and the two string types. `String` is heap-allocated and growable — you use it for text you build at runtime. `&str` is a borrowed reference to fixed text, like a string literal. The instructor flagged a common early mistake: using `i32` for a balance field when it should always be `u64`, since a negative balance makes no sense and can cause real bugs.

The second half of the session covered functions and control flow. Functions in Rust take typed parameters and return typed values. The `->` syntax specifies the return type. The unusual part: the last expression in a function body is the return value automatically — no `return` keyword, and crucially, no semicolon on that final line. Adding a semicolon turns it into a statement, and the function returns nothing. This trips up new Rustaceans constantly. The session also covered `for` loops with ranges (`1..5` vs `1..=5`), `while` loops, and the `loop` keyword for infinite loops that run until you `break` out.

The session closed with a reminder that everything here feeds directly into Session 3. The `mut` keyword on variables is the foundation for understanding `&mut` — mutable borrows. Immutability on variables is the same principle as immutability on borrowed references. The concepts compound, they don't reset.

---

## The big idea

Rust forces you to be explicit about everything: whether a variable can change, what type it holds, what a function returns. This explicitness is what lets the compiler catch mistakes before they run. Immutability by default is not a limitation — it is a guarantee that a variable's value will not change somewhere you didn't expect.

---

## Key concepts covered

### Variables and mutability

Variables are declared with `let`. They are immutable by default. Add `mut` to allow changes.

```rust
let balance = 1000;       // immutable — cannot be reassigned
let mut balance = 1000;   // mutable — can be reassigned
balance = 1500;           // only works because of mut
```

### Constants vs shadowing

`const` is for values that never change. Always needs a type. Always uppercase by convention.

Shadowing creates a new variable with the same name — not the same as mutating.

```rust
const MAX_SUPPLY: u64 = 1_000_000;

let a = 10;
let a = 12;   // shadows the original — a new binding, not a mutation
```

### Data types

Every variable in Rust has a type. Common ones from this session:

| Type | Holds | When to use |
|---|---|---|
| `i32` | Signed integer | General numbers that could be negative |
| `u64` | Unsigned integer | Amounts that can never be negative, like lamports |
| `bool` | true or false | Flags, conditions |
| `String` | Owned, growable text | Text you build or modify at runtime |
| `&str` | Borrowed text | Fixed labels, string literals |

### Functions

Functions take typed parameters and return typed values. The return type goes after `->`. The last expression (no semicolon) is returned automatically.

```rust
fn add(a: i32, b: i32) -> i32 {
    a + b   // no semicolon — this is the return value
}
```

### Loops

```rust
for i in 1..=5 { }        // range — 1..5 stops before 5, 1..=5 includes 5
while count <= 5 { }      // repeats while condition is true
loop { if done { break; } }  // infinite until break
```

---

## Q&A from students

**Q: Are Rust variables immutable by default?**

A: Yes. You must add `mut` explicitly if the value needs to change.

---

**Q: Do we always have to specify the type?**

A: Not always — Rust can infer types in most cases. But specifying the type makes your intent clear and can help avoid mistakes, especially with numbers (for example, making sure a balance is `u64` not `i32`).

---

**Q: Should constants always be written in uppercase?**

A: It is not required, but it is the convention in Rust. Uppercase names make it easy to spot constants when reading code.

---

**Q: Are constants mutable?**

A: No. A constant can never be `mut`. That is the whole point of `const`.

---

**Q: What is the difference between `1..5` and `1..=5`?**

A: `1..5` stops before 5 — it goes 1, 2, 3, 4. `1..=5` includes 5 — it goes 1, 2, 3, 4, 5.

---

**Q: Why would I use an infinite loop in real life?**

A: When a program needs to keep running until a specific event happens — like waiting for a network response or monitoring a stream. In most beginner programs you will use `for` and `while`.

---

## Moments worth remembering

- "A glass is the variable. The water is the value." — the instructor's analogy for what a variable is
- Using `i32` for a SOL balance is dangerous — it can go negative. Always use `u64` for lamport amounts
- The `->` in a function signature is not optional if the function returns a value. Forgetting it is a common early mistake

---

## Connections

Everything in this session feeds directly into Session 3. Variables and `mut` are the foundation for understanding `&` (borrow) and `&mut` (mutable borrow). You will see these exact concepts again — but applied to how Rust tracks who owns what.
