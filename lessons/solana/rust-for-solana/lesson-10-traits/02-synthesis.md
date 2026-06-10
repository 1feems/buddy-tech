---
title: "Lesson 10 Synthesis — Traits"
description: "How Rust traits work and how Anchor uses them to handle serialization and account validation."
---

# Lesson 10 Synthesis — Traits

---

## The core idea

A trait is a promise. If a type implements a trait, it guarantees it provides certain behavior.

```rust
trait Validate {
    fn is_valid(&self) -> bool;
}

impl Validate for SubscriptionPlan {
    fn is_valid(&self) -> bool {
        self.price > 0 && self.interval > 0
    }
}
```

Now any code that accepts `impl Validate` works with `SubscriptionPlan` — and with anything else that implements the same trait.

---

## `derive` — free trait implementations

Most of the traits you will use on account structs come from `derive` macros:

```rust
#[derive(AnchorSerialize, AnchorDeserialize, Clone, Default)]
pub struct SubscriptionAccount {
    pub subscriber: Pubkey,
    pub is_active:  bool,
    pub expires_at: i64,
}
```

| Derived trait | What it does |
|---|---|
| `AnchorSerialize` | Converts the struct to bytes to store on-chain |
| `AnchorDeserialize` | Reads bytes from the account and reconstructs the struct |
| `Clone` | Allows making a copy of the struct |
| `Default` | Provides a zero/empty default for each field |

You do not write these implementations — `derive` generates them. But knowing they exist helps you understand Anchor error messages.

---

## Common standard traits

| Trait | What it means |
|---|---|
| **`Display`** | How to format a type for printing with `{}` |
| **`Debug`** | How to format for debug printing with `{:?}` |
| **`Clone`** | Makes an explicit copy of a value |
| **`Copy`** | Makes an implicit copy — integers and booleans are `Copy` |
| **`PartialEq`** | Allows `==` comparisons between two values |

---

## How Anchor uses traits

The `Accounts` trait is the contract Anchor expects every context struct to fulfill. When you write:

```rust
#[derive(Accounts)]
pub struct Subscribe<'info> {
    pub subscriber: Signer<'info>,
    #[account(mut)]
    pub subscription: Account<'info, SubscriptionAccount>,
}
```

The `#[derive(Accounts)]` macro implements the `Accounts` trait for this struct automatically. Anchor then uses that trait to validate and deserialize accounts before your instruction runs.

---

## Why it matters for your contract

When you see an error like "the trait `AnchorDeserialize` is not implemented for `MyType`" — you forgot to add `#[derive(AnchorDeserialize)]` on a custom type inside your account struct. Traits are what connect your Rust types to Anchor's runtime.

---

## Where to study this

Full content is in **Ackee School Lesson 2 — Rust 101**:

→ `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md`
