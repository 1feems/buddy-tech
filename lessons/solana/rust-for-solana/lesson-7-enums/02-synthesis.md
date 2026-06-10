---
title: "Lesson 7 Synthesis — Enums and Pattern Matching"
description: "How enums work in Rust and why they are essential for error handling and state in Solana programs."
---

# Lesson 7 Synthesis — Enums and Pattern Matching

---

## The core idea

An enum is a type that can be one of several named options — and only one at a time.

```rust
enum SubscriptionStatus {
    Active,
    Expired,
    Cancelled,
}
```

`match` forces you to handle every option. If you add a new variant and forget to handle it in a match block, the compiler tells you.

---

## The two most important enums in Rust

**`Option<T>`** — a value that might or might not exist:
- `Some(value)` — the value is there
- `None` — no value

**`Result<T, E>`** — an operation that might succeed or fail:
- `Ok(value)` — success, here is the result
- `Err(error)` — failure, here is what went wrong

Every Anchor instruction returns `Result<()>`. Every validation check returns an error variant when something is wrong.

---

## Why it matters for your subscription contract

```rust
#[error_code]
pub enum ErrorCode {
    #[msg("Subscription is not active")]
    SubscriptionInactive,
    #[msg("Plan price cannot be zero")]
    InvalidPrice,
    #[msg("Subscription has expired")]
    SubscriptionExpired,
}
```

This is your contract's error enum. When a check fails, you return one of these variants. Anchor converts it into a clean error message that comes back to the client.

```rust
require!(plan.price > 0, ErrorCode::InvalidPrice);
require!(subscription.is_active, ErrorCode::SubscriptionInactive);
```

`require!` checks a condition and returns the error variant if it fails. It is shorthand for a match on a Result.

---

## Key terms

| Term | What it means |
|---|---|
| **Enum** | A type that can be one of several named options |
| **Variant** | One of the options — `Active`, `Expired`, etc. |
| **`match`** | Handle every variant — compiler enforces completeness |
| **`Option<T>`** | Some value or nothing — no null pointer crashes |
| **`Result<T, E>`** | Success or failure — no unchecked exceptions |
| **`#[error_code]`** | Anchor macro for defining custom program errors |
| **`require!`** | Anchor macro for validation — panics with your error if the condition fails |

---

## Where to study this

Full content is in **Ackee School Lesson 2 — Rust 101**:

→ `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md`

For how errors surface in a running program: **Ackee Lesson 5 — Dev and Debug**.
