---
title: "Lesson 9 Synthesis — Error Handling"
description: "How Result and Option work in Rust, and how to write clean error handling for Anchor programs."
---

# Lesson 9 Synthesis — Error Handling

---

## The core idea

Rust has no exceptions. If a function can fail, it says so in its return type by returning `Result<T, E>`.

```rust
// This function either succeeds (returns Ok with a u64) or fails (returns Err with an ErrorCode)
pub fn calculate_payment(price: u64, multiplier: u64) -> Result<u64> {
    let total = price.checked_mul(multiplier)
        .ok_or(ErrorCode::Overflow)?;
    Ok(total)
}
```

The `?` operator at the end of a fallible call means: "if this is an Err, stop here and return that error. If it is Ok, unwrap it and keep going."

---

## `Option<T>` — a value that might not exist

```rust
let maybe_plan: Option<&SubscriptionPlan> = plans.get(&plan_key);

match maybe_plan {
    Some(plan) => println!("Price: {}", plan.price),
    None       => println!("Plan not found"),
}
```

`Option` is Rust's replacement for null. If something might not exist, it is wrapped in `Option`. You cannot use it without explicitly handling the `None` case.

---

## Custom errors in Anchor

```rust
#[error_code]
pub enum ErrorCode {
    #[msg("Subscription plan price cannot be zero")]
    InvalidPrice,
    #[msg("Subscription is not active")]
    SubscriptionInactive,
    #[msg("Payment amount does not match plan price")]
    IncorrectPaymentAmount,
    #[msg("Subscription has expired")]
    SubscriptionExpired,
}
```

And in your instruction logic:

```rust
require!(plan.price > 0, ErrorCode::InvalidPrice);
require!(subscription.is_active, ErrorCode::SubscriptionInactive);
require!(amount == plan.price, ErrorCode::IncorrectPaymentAmount);
```

`require!` checks the condition. If it is false, the instruction returns the error immediately and does nothing else.

---

## Why it matters for your subscription contract

| Check | Error to return |
|---|---|
| Payment amount must match plan price | `IncorrectPaymentAmount` |
| Subscription must be active to collect | `SubscriptionInactive` |
| Plan price must be greater than zero | `InvalidPrice` |
| Subscription has passed expiry timestamp | `SubscriptionExpired` |

Every validation in your contract is a `require!` call. If any fails, the transaction is rejected and the user's funds are returned — nothing is written on-chain.

---

## Key terms

| Term | What it means |
|---|---|
| **`Result<T, E>`** | Either `Ok(value)` or `Err(error)` — never both |
| **`Option<T>`** | Either `Some(value)` or `None` — Rust's way of saying "might not exist" |
| **`?` operator** | Propagate an error up — if `Err`, return it; if `Ok`, unwrap and continue |
| **`require!`** | Anchor macro — check a condition, return a custom error if false |
| **`#[error_code]`** | Anchor attribute — marks an enum as a set of program error types |

---

## Where to study this

Full content is in **Ackee School Lesson 2 — Rust 101**:

→ `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md`
