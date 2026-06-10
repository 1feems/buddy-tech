---
title: "Lesson 13 Synthesis — Smart Pointers"
description: "Stub — low priority. Box, Rc, and RefCell in Rust."
---

# Lesson 13 Synthesis — Smart Pointers

> **Low priority — no source needed yet.** Smart pointers rarely appear in basic Solana programs. Read this only if you encounter a compiler error mentioning `Box`, `Rc`, or `RefCell`.

---

## The three main smart pointers

**`Box<T>` — heap allocation**
Use when a type's size is not known at compile time, or when you need to pass a large value without copying it.

```rust
let big_account = Box::new(LargeAccountData { /* ... */ });
```

On Solana, you will occasionally see `Box<Account<'info, T>>` when the account struct is large enough to overflow the stack.

**`Rc<T>` — shared ownership, single-threaded**
Allows multiple owners of the same value. Each clone increments a reference count. When the count hits zero, the value is dropped. Not used in Solana programs.

**`RefCell<T>` — interior mutability**
Allows mutation through an immutable reference — enforced at runtime instead of compile time. Used occasionally in testing and simulation code. Not used in on-chain programs.

---

## When you might encounter Box on Solana

Large account structs can cause stack overflow during deserialization. The fix:

```rust
#[account(mut)]
pub large_account: Box<Account<'info, LargeStruct>>,
```

This allocates the account on the heap instead of the stack. If Anchor gives you a "stack size exceeded" error, this is the fix.

---

## Where to study this when needed

If you hit a specific error mentioning smart pointers, ask Claude to explain it in context. A full lesson is not needed until a real use case comes up.
