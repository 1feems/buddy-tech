# Session 3 — Ownership, Borrowing & Memory

**Recording:** https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing

---

## Ownership

In Rust, every piece of data has exactly **one owner**. When the owner is done, the data is gone. This is how Rust manages memory without a garbage collector.

Think of it like a borrowed book. Only one person holds it at a time. When they're done, it goes away — no one needs to clean it up.

```rust
let name = String::from("Alice"); // name owns this string
let other = name;                 // ownership moves to other
// println!("{}", name);          // ERROR — name no longer owns it
```

**Why this matters:** Solana accounts work the same way. A program owns an account's data. Passing that data between instructions is an ownership transfer.

---

## Borrowing

Instead of moving ownership, you can **lend** data temporarily using a reference (`&`). The original owner keeps ownership — you're just looking.

```rust
let name = String::from("Alice");
let length = get_length(&name);  // lend name, don't move it
println!("{}", name);            // still works — name still owns it

fn get_length(s: &String) -> usize {
    s.len()
}
```

- `&` = read-only borrow (many allowed at once)
- `&mut` = mutable borrow (only one allowed at a time)

```rust
fn append_signature(report: &mut String) {
    report.push_str(" — signed");
}
```

**Why this matters:** In Solana, instructions borrow account data. Understanding `&` vs `&mut` is how you control what can be read vs modified.

---

## Lifetimes

A lifetime is how long a reference is valid. Rust tracks this automatically in most cases — but it won't let you hold a reference to something that no longer exists.

```rust
// This fails — local variable is gone when function ends
fn bad() -> &str {
    let s = String::from("hello");
    &s  // ERROR — s gets dropped here, reference would be invalid
}
```

You'll mostly encounter lifetimes as compiler errors that tell you a reference outlived its data. That's Rust protecting you from crashes.

---

## Stack vs Heap

Your program has two places to store data:

**Stack** — fast, fixed size, automatically cleaned up
- Simple types live here: `i32`, `bool`, `f64`
- Analogy: a stack of plates — you add and remove from the top

**Heap** — slower, flexible size, manually managed (in other languages)
- Complex types live here: `String`, `Vec`
- Analogy: a storage unit — you put things in, get them back by address

Rust handles heap cleanup automatically through ownership — when the owner goes away, the heap memory is freed.

---

## Homework — Safe Data Transfer Program

Build a program that:
- Passes data between functions
- Observes what happens when ownership transfers
- Fixes ownership errors using borrowing

**Challenge exercises:**
1. Write `fn append_signature(report: &mut String)` that adds text to the end of a string
2. Try creating two `&mut` references to the same String at the same time — read the error
3. Rewrite a function to pass data by value instead of reference — what breaks?
4. Try returning a `&str` that points to a local variable — what does the compiler say?
