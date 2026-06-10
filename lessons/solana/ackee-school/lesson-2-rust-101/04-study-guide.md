---
title: "Lesson 2 Study Guide — Rust 101"
description: "Key terms, review questions, and patterns to recognize in Rust code."
---

# Lesson 2 Study Guide — Rust 101

---

## Key Terms

| Term | Plain English definition |
|---|---|
| Immutable | Cannot be changed after it is set. All Rust variables are immutable by default. |
| `mut` | Keyword that makes a variable mutable (changeable) |
| `u64` | Unsigned 64-bit integer — positive numbers only, up to ~18 quintillion |
| `i64` | Signed 64-bit integer — positive and negative numbers |
| `String` | An owned, growable piece of text stored on the heap |
| `&str` | A borrowed, read-only view into a string |
| Struct | A custom type that groups related fields |
| Enum | A type that can be one of several named variants |
| Ownership | The rule that every value has exactly one owner at a time |
| Move | Transferring ownership from one variable to another |
| Borrow | Temporarily using a value without taking ownership — via a reference (`&`) |
| `&T` | An immutable reference — read but cannot modify |
| `&mut T` | A mutable reference — can read and modify |
| Trait | A set of behaviors that a type can implement (like an interface) |
| Lifetime | An annotation that tells the compiler how long a reference is valid |
| `Result<T,E>` | A type representing either success (`Ok`) or failure (`Err`) |
| `Option<T>` | A type representing either a value (`Some`) or nothing (`None`) |
| Crate | The basic compilation unit in Rust (a binary or library) |
| Module | A way to organize code within a crate using `mod` |

---

## Review Questions

**Variables and types:**
1. What keyword makes a variable mutable?
2. Why are variables immutable by default in Rust?
3. What is the difference between `u32` and `i32`?
4. When would you use `u64` vs `i64` for storing a money amount?

**Strings:**
5. What is the difference between `String` and `&str`?
6. When should you use `String` and when should you use `&str`?
7. How do you get a string slice from a `String`?

**Ownership:**
8. What are the three ownership rules?
9. What happens to a value when its owner goes out of scope?
10. What is the difference between a move and a copy?
11. Why do integers get copied automatically but `String` does not?

**References:**
12. How do you pass a value by reference instead of moving it?
13. How many mutable references can you have to a value at one time?
14. Can you have an immutable reference and a mutable reference to the same value at the same time?

**Traits and lifetimes:**
15. What is a trait? Name one trait you will see in every Anchor program.
16. What does a lifetime annotation like `'a` mean in practice?
17. Why do you need lifetimes when returning references from functions?

**Error handling:**
18. What does `Ok(value)` represent? What does `Err(e)` represent?
19. What is the difference between `Result` and `Option`?
20. When would you return `None` vs `Err`?

---

## Patterns to Recognize in Anchor Code

When you open an Anchor program, you will see these patterns immediately:

```rust
// A struct defining on-chain account data
#[account]
pub struct SubscriptionAccount {
    pub subscriber: Pubkey,    // [u8; 32] — a wallet address
    pub amount: u64,            // payment amount in lamports
    pub is_active: bool,
    pub expires_at: i64,
}
```
→ This is a **struct**. Every field uses a data type from this lesson.

```rust
// An instruction function
pub fn subscribe(ctx: Context<Subscribe>, amount: u64) -> Result<()> {
    // ...
    Ok(())
}
```
→ Returns `Result<()>` — success or error. The `()` means "no return value on success."

```rust
// A custom error enum
#[error_code]
pub enum SubscriptionError {
    InvalidPlan,
    AlreadySubscribed,
    InsufficientFunds,
}
```
→ This is an **enum** used for error codes.

```rust
// Account validation struct with lifetime
#[derive(Accounts)]
pub struct Subscribe<'info> {
    pub subscriber: Signer<'info>,
    pub subscription: Account<'info, SubscriptionAccount>,
}
```
→ The `'info` is a **lifetime**. Every account reference uses it.

---

## Quick Reference: When to Use What

| I want to... | Use this |
|---|---|
| Store a payment amount | `u64` |
| Store a timestamp | `i64` |
| Store an on/off flag | `bool` |
| Store a wallet address | `Pubkey` (which is `[u8; 32]`) |
| Group related fields | `struct` |
| Represent multiple possible states | `enum` |
| Return success or error | `Result<T, E>` |
| Return something that might not exist | `Option<T>` |
| Use a value without owning it | `&T` (reference) |
| Modify a value you don't own | `&mut T` (mutable reference) |
