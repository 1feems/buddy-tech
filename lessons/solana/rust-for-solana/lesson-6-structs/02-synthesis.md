---
title: "Lesson 6 Synthesis — Structs"
description: "How structs work in Rust and how they become Anchor accounts."
---

# Lesson 6 Synthesis — Structs

---

## The core idea

A struct is a blueprint for a custom data type. You define what fields it has and what type each field is. Rust will not let you use a struct without filling in every field — no undefined or null values.

```rust
struct SubscriptionPlan {
    price:    u64,
    interval: u64,
    owner:    Pubkey,
}
```

That is your on-chain subscription plan. Three fields. Fully typed. No ambiguity.

---

## Why it matters for your subscription contract

Every account in your program is a struct:

| Struct | Fields | Purpose |
|---|---|---|
| `SubscriptionPlan` | `price`, `interval`, `owner` | The plan a subscriber signs up for |
| `SubscriptionAccount` | `subscriber`, `plan`, `is_active`, `expires_at` | One user's subscription state |

In Anchor, you add `#[account]` above the struct and Anchor handles serializing it to and from on-chain storage automatically.

```rust
#[account]
pub struct SubscriptionAccount {
    pub subscriber:  Pubkey,
    pub plan:        Pubkey,
    pub is_active:   bool,
    pub expires_at:  i64,
}
```

The `#[account]` macro does the serialization work. You write the struct. Anchor does the rest.

---

## impl — attaching methods to a struct

```rust
impl SubscriptionAccount {
    pub fn is_expired(&self, current_time: i64) -> bool {
        current_time > self.expires_at
    }
}
```

`impl` lets you attach functions to your struct. `self` refers to the specific instance — like `this` in JavaScript.

---

## Key terms

| Term | What it means |
|---|---|
| **Struct** | A custom type that groups named fields together |
| **Field** | One named value inside a struct |
| **Instance** | A specific struct with actual values filled in |
| **`impl`** | Where you attach methods to a struct |
| **`self`** | The current instance — `&self` to read, `&mut self` to modify |
| **`#[account]`** | Anchor macro that turns a struct into a serializable on-chain account |

---

## Where to study this

Full content is in **Ackee School Lesson 2 — Rust 101**:

→ `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md`

Also see **Ackee Lesson 3 — Programming Model I** for how structs are used as Anchor accounts in practice.
