---
title: "Session 3 — Synthesis"
description: "What was covered in Session 3 — read this instead of rewatching the recording."
---

# Session 3 — Synthesis

**Recording:** [Google Drive](https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing)

---

## Overview

What was covered in this session — quick version. Read this instead of watching the recording.

- Stack vs heap: simple values (integers, booleans) live on the stack. Strings and structs live on the heap because their size can change. Rust tracks exactly when to free heap memory — no garbage collector needed
- Move vs copy: stack types are copied when assigned. Heap types like `String` are **moved** — after the move, the original is gone
- Ownership rule: every value has exactly one owner. When the owner goes out of scope, the value is dropped and memory is freed
- Borrowing with `&`: lets a function use a value without taking ownership. The original stays valid. Many immutable borrows allowed at once
- Mutable borrowing with `&mut`: lets a function modify the value. Only one mutable borrow allowed at a time — no immutable borrows at the same time
- Dangling references are a compile error in Rust. You cannot return a reference to a value that gets dropped when the function ends

**Homework:** Safe Data Transfer Program — pass a name and message between functions using references. Challenge exercises: try two mutable borrows, try returning a `&str` from a local variable, refactor to pass by value and see what changes.

---

## Summary

The session opened with a question: how does Rust manage memory without a garbage collector? The instructor set up the answer with a mental model — two places values can live. The stack is fast and automatic. It holds values whose size is known at compile time: integers, booleans, characters. When a function ends, its stack is cleaned up instantly. The heap is for values whose size can grow at runtime — like a `String` that starts as a few characters and gets longer. The instructor compared the stack to a restaurant counter (fast, small, known size) and the heap to a storeroom (more space, slower to access, needs explicit management).

With that foundation in place, the instructor introduced ownership — Rust's core rule. Every value has exactly one owner. When the owner goes out of scope, the value is dropped and the memory is freed. This is what replaces the garbage collector: no runtime scanning, just a compile-time rule. The consequence is the move: when you assign a heap-allocated value like a `String` to a new variable, the original is invalidated. Rust prevents two variables from pointing at the same heap memory simultaneously because freeing it twice would be a bug. Stack types like integers are not moved — they are cheap to copy, so Rust just copies them.

The practical tool for working around moves is borrowing. Instead of giving a function ownership of a value, you lend it — pass `&value` — and ownership stays with the original variable. The function can read the data; the original remains valid after the call returns. The instructor showed this with a safe data transfer example: passing the same name to two functions back-to-back using `&name` instead of `name`. Mutable borrows (`&mut`) let a function modify the data, but Rust enforces a hard rule: only one mutable borrow can exist at a time, and no immutable borrows can exist at the same time as a mutable borrow.

The session closed with dangling references — what happens when you try to return a reference to a local variable that gets dropped when the function ends. Rust refuses to compile it. The instructor showed the correct pattern: return the value itself instead of a reference, and let ownership transfer to the caller. One student asked about `Box` — the heap-allocation type from Java experience. The instructor noted it would be covered later; for now, heap allocation happens automatically when you use `String`, `Vec`, and structs. This session's patterns appear directly in Solana programs, where accounts are passed as mutable references to instruction handlers.

---

## The big idea

Ownership is what makes Rust unique. Every other language either makes you manage memory manually (and get it wrong) or uses a garbage collector (and pay the performance cost). Rust does neither — it figures out exactly when to free memory at compile time, using one rule: every value has one owner, and when that owner is done, the value is cleaned up.

---

## Key concepts covered

### Stack vs heap

The stack is fast, fixed-size, automatic cleanup. Used for integers, booleans, characters.

The heap is flexible, can hold data whose size changes at runtime. Used for `String`, `Vec`, structs. When you write `let s = String::from("hello")`, a small pointer lives on the stack — the actual text data lives on the heap.

### Move vs copy

Stack types are copied when assigned to a new variable. Both copies are valid.

```rust
let x = 5;
let y = x;
println!("x = {}, y = {}", x, y);  // both valid — stack copy
```

Heap types are moved. After a move, the original is invalid.

```rust
let s1 = String::from("hello");
let s2 = s1;
println!("{}", s1);  // ❌ s1 was moved into s2 — s1 is gone
```

Rust does this intentionally. Silently copying a large string every time it is assigned would be slow and surprising.

### Borrowing with `&`

Pass `&value` to lend without giving up ownership. The function can read but not change.

```rust
fn print_name(name: &String) {
    println!("{}", name);
}

let name = String::from("Rust");
print_name(&name);
println!("{}", name);  // still valid — we only lent it
```

### Mutable borrowing with `&mut`

Pass `&mut value` to let the function modify the data. The variable must be `mut`. Only one mutable borrow allowed at a time.

```rust
fn update_name(name: &mut String) {
    name.push_str(" School");
}

let mut name = String::from("Rust");
update_name(&mut name);
println!("{}", name);   // prints: Rust School
```

### Dangling references

Returning a reference to a local variable is a compile error — the variable is dropped when the function ends, making the reference invalid.

```rust
// ❌ This does not compile
fn dangle() -> &String {
    let s = String::from("hello");
    &s   // s gets dropped here — the reference would point to nothing
}

// ✅ Return the value itself instead
fn no_dangle() -> String {
    let s = String::from("hello");
    s   // ownership transfers to the caller
}
```

---

## Q&A from students

**Q: In Java, objects are created on the heap. In Rust, when should I use `Box`? If I can access stack memory, why manually allocate something on the heap?**

A: The instructor noted this would be covered after the session. The short answer: `Box` forces a value onto the heap, which is useful when you need a fixed-size pointer to something whose size is unknown at compile time (like a recursive type). For most beginner programs you will not need it — heap allocation happens automatically when you use `String`, `Vec`, and structs.

---

## Moments worth remembering

- The instructor compared the stack to a restaurant counter (fast, known size, easy cleanup) and the heap to a store room (flexible, slower)
- Rust moves heap data rather than copying it because copying a million-character string silently would be "slow and surprising"
- The safe data transfer program — passing `name` to two functions using `&name` instead of `name` — is the exact pattern you will use in Solana programs when passing account data between instructions
- "Ironclaw" was referenced as a real Rust codebase — the instructor showed that references and ownership appear in real production code

---

## Connections

Solana instruction handlers receive accounts as mutable references (`&mut`). The single mutable reference rule — which you practiced in the homework — means two parts of a program cannot accidentally write to the same account at the same time. Session 3 is directly applicable to every Solana program you will write.
