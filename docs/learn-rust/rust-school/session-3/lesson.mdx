---
title: "Session 3 — Ownership, Borrowing & Memory"
description: "How Rust manages memory without a garbage collector — and why this is Rust's most important idea."
---

# Session 3 — Ownership, Borrowing & Memory

**Type:** Core language concepts
**Code Level:** Intermediate — reading and fixing ownership errors

---

## Overview

Learn how Rust manages memory without a garbage collector through ownership, borrowing, and lifetimes. This lesson explains why values move or copy, how references let code share data safely, and how Rust prevents invalid memory access before a program runs.

> **Recording:** https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing

---

## Why This Matters

Most languages handle memory one of two ways:

1. **Manual management** (C, C++) — fast, but you can forget to free memory, use it after it's freed, or have two pointers to the same data causing crashes
2. **Garbage collection** (Java, Python, Go) — automatic, but the GC pauses your program to clean up, adding unpredictable latency

Rust does neither. It uses **ownership rules enforced at compile time** to know exactly when to clean up memory — no pauses, no manual work, no bugs.

**Rust relevance:** Ownership is what makes Rust unique. It's the reason for most of the compiler errors beginners hit, and the reason Rust code is trusted in production.

**Solana relevance:** Solana programs pass accounts between functions constantly. Ownership rules determine who is responsible for account data — and prevent bugs where two parts of a program accidentally write to the same account at the same time.

---

## Core Concept

Every value in Rust has **exactly one owner.** When the owner is done, the value is cleaned up. You can temporarily lend a value to another function using references (`&`) — but the original owner always stays in charge.

This single rule — one owner at a time — is what eliminates an entire class of memory bugs.

---

## Mental Model

**Ownership:** Think of it like a set of car keys. When you hand someone your keys — not a copy, the only set — you can't drive while they have them. When they return the keys (or when the scope ends), the car gets cleaned up.

**Borrowing:** Lending your notes to a classmate. An immutable borrow (`&`) is letting them read but not change. A mutable borrow (`&mut`) is letting them write in your notebook — but only one person can do that at a time.

**Stack vs Heap:** The stack is a rack of fixed-size cubbies — fast in, fast out. The heap is a storage room — flexible, can hold big things, takes a little longer to access.

---

## Key Concepts

### Stack and Heap

**Stack:** Fast, fixed-size. Used for integers, booleans, and other types whose size is known at compile time. When a function ends, its stack data is automatically cleaned up.

**Heap:** Flexible, can grow. Used for `String`, `Vec`, and structs whose size can change at runtime. Data on the heap requires a pointer on the stack that points to where it lives.

When you write `let s = String::from("hello")`, a small pointer lives on the stack. The actual text data lives on the heap.

### Move vs Copy

**Stack-only types are copied** when assigned to a new variable or passed to a function. Both the original and the copy remain valid.

**Heap-allocated types are moved.** After a move, the original variable is invalid. Rust does this intentionally — copying a large heap value (like a million-character string) silently would be slow and surprising.

### Ownership

Three rules:
1. Every value has exactly one owner
2. There can only be one owner at a time
3. When the owner goes out of scope, the value is dropped

### Borrowing with `&`

A reference (`&`) lets a function use a value without taking ownership. The original variable keeps its ownership. The function can read the data but not change it.

You can have as many immutable references as you want at the same time.

### Mutable Borrowing with `&mut`

A mutable reference (`&mut`) lets a function both read and modify borrowed data. But Rust enforces a strict rule: **you can only have one mutable reference at a time.** And you can't have a mutable reference at the same time as any immutable references.

This prevents data races at compile time.

### Borrowing Rules

1. Any number of immutable references (`&T`) — OR — exactly one mutable reference (`&mut T`)
2. Never both at the same time
3. References must always be valid — Rust won't let you create a dangling reference

### Dangling References

A dangling reference points to memory that has already been freed. In C/C++, this causes crashes. In Rust, it's a compile error. If a function creates a value and tries to return a reference to it, Rust rejects this — the value will be dropped when the function ends.

The fix is to return the value itself (transferring ownership), not a reference to it.

### Lifetimes

Lifetimes answer the question: how long can a reference live?

Every reference has a lifetime — the scope in which it's valid. Rust tracks these automatically in most cases. When it can't infer them (usually with complex function signatures), you annotate them manually.

The core rule: **a reference cannot outlive the data it points to.**

---

## Syntax Breakdown

```rust
// Stack copy — both x and y are valid
let x = 5;
let y = x;
println!("x = {}, y = {}", x, y);  // ✅

// Heap move — s1 is no longer valid after the move
let s1 = String::from("hello");
let s2 = s1;
// println!("{}", s1);  // ❌ value was moved — s1 is gone
println!("{}", s2);     // ✅

// Immutable borrow — name keeps ownership
fn print_name(name: &String) {
    println!("{}", name);
}
let name = String::from("Rust");
print_name(&name);        // pass a reference
println!("{}", name);     // ✅ name is still valid

// Mutable borrow — modifies the value in place
fn update_name(name: &mut String) {
    name.push_str(" School");
}
let mut name = String::from("Rust");
update_name(&mut name);
println!("{}", name);   // prints: Rust School

// Dangling reference — compiler error
// fn dangle() -> &String {
//     let s = String::from("hello");
//     &s    // ❌ s is dropped when function ends — reference would be invalid
// }

// Correct: return the value, not a reference
fn no_dangle() -> String {
    let s = String::from("hello");
    s   // ownership transferred to caller
}
```

---

## Step-by-Step Walkthrough

Tracing the fixed Safe Data Transfer Program:

```rust
fn greet(name: &String) {
    println!("Hello {}", name);
}

fn shout(name: &String) {
    println!("HEY {}", name.to_uppercase());
}

fn main() {
    let name = String::from("Amara");
    greet(&name);   // step 1: lend name to greet — ownership stays with main
    shout(&name);   // step 2: lend name to shout — still valid because we only borrowed
}
```

1. `main` owns `name`
2. `greet` receives a reference — it can read `name` but doesn't own it
3. When `greet` ends, the reference is dropped — `name` is still valid in `main`
4. `shout` receives another reference — same pattern
5. When `main` ends, `name` is dropped — memory is freed

---

## Important Rules

- One owner per value — always
- Stack types copy; heap types move (unless you use `clone()` or borrow)
- `&` = immutable borrow — many allowed at once
- `&mut` = mutable borrow — only one at a time, no immutable borrows at the same time
- References can't outlive the data they point to

---

## Common Mistakes

**Using a value after moving it:**
```rust
let s1 = String::from("hello");
let s2 = s1;
println!("{}", s1);  // ❌ s1 was moved into s2
```
Fix: use `&s1` to borrow, or `s1.clone()` to make a copy.

**Two mutable references:**
```rust
let mut s = String::from("hello");
let r1 = &mut s;
let r2 = &mut s;  // ❌ cannot borrow as mutable more than once
```

**Mixing mutable and immutable references:**
```rust
let mut s = String::from("hello");
let r1 = &s;      // immutable borrow
let r2 = &mut s;  // ❌ can't have mutable borrow while immutable borrow exists
```

**Forgetting `mut` on the variable when you need `&mut`:**
```rust
let name = String::from("Rust");
update_name(&mut name);  // ❌ name is not declared mut
```

---

## Rust + Solana Engineering Relevance

- **Accounts as mutable borrows** — Solana instruction handlers receive accounts as mutable references (`&mut`). The program borrows them, reads or writes account data, and returns control. Understanding `&mut` is understanding how Solana modifies account state.
- **Preventing double-write bugs** — The single mutable reference rule means two parts of a program can't accidentally write to the same account at the same time. This is a compile-time guarantee in Rust.
- **No garbage collector = predictable performance** — Solana programs have strict compute unit budgets. A GC pause would blow that budget unpredictably. Rust's ownership-based cleanup is deterministic.

---

## Production Engineering Insight

Data races — where two threads modify the same memory at the same time — are one of the hardest bugs to find and reproduce. They only show up under specific timing conditions in production. Rust's borrowing rules make data races a compile-time error, not a production incident.

---

## Mini Exercise

Write a program with two functions:
1. `greet(name: &String)` — prints "Hello, [name]"
2. `shout(name: &String)` — prints the name in uppercase

Call both from `main` using the same `name` variable. The goal is to pass `name` to both functions without moving it.

---

## Solana Reflection

A Solana program receives multiple account references in a single instruction. Why would it be dangerous if two of those accounts could be the same account — and how does Rust's borrowing system help prevent that kind of bug?

---

## Key Takeaways

- Every value has one owner — when the owner goes out of scope, the value is dropped
- Stack types copy automatically; heap types like `String` move ownership
- `&` borrows without taking ownership — many immutable borrows allowed at once
- `&mut` borrows with permission to modify — only one at a time
- Rust prevents dangling references at compile time
- Lifetimes describe how long a reference is valid — Rust tracks them automatically in most cases

---

## Vocabulary

| Term | Meaning |
|---|---|
| Owner | The variable that is responsible for a value's lifetime |
| Move | Transferring ownership from one variable to another |
| Copy | Duplicating a value — only works for stack types |
| Borrow | Using a value via a reference without taking ownership |
| Reference | A pointer to a value — `&T` for immutable, `&mut T` for mutable |
| Dangling reference | A reference pointing to memory that has already been freed |
| Lifetime | The scope during which a reference is valid |
| Drop | What happens when a value's owner goes out of scope — memory is freed |

---

## Connection to Future Lessons

- **Session 4** — Collections like `Vec` and `HashMap` use ownership and borrowing constantly. You'll see `&` and `&mut` everywhere once you start working with them.
- **Solana programs** — Every instruction handler borrows accounts. Ownership is not just theory — it's the structure of every Solana program you'll write.
