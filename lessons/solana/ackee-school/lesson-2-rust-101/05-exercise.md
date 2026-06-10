---
title: "Lesson 2 Exercise — Rust 101"
description: "Hands-on Rust exercises using the subscription payment contract as context."
---

# Lesson 2 Exercise — Rust 101

Use the [Rust Playground](https://play.rust-lang.org) to write and run these exercises.

---

## Exercise 1 — Define the Subscription Account Struct

Your subscription payment contract needs to store data about each subscriber. Define the struct.

**Requirements:**
- Field `subscriber` — stores a wallet address as an array of 32 unsigned 8-bit integers
- Field `amount` — stores a payment amount in lamports (unsigned, 64-bit)
- Field `plan_id` — stores which payment plan (unsigned, 32-bit)
- Field `is_active` — stores whether the subscription is active (boolean)
- Field `expires_at` — stores the expiry timestamp, which can be negative for "never" (signed, 64-bit)

**Starter:**
```rust
struct SubscriptionAccount {
    // your fields here
}

fn main() {
    let account = SubscriptionAccount {
        // fill in values
    };
    println!("active: {}", account.is_active);
    println!("amount: {}", account.amount);
}
```

---

## Exercise 2 — Define the Subscription Status Enum

The subscription can be in one of three states. Define an enum and use `match` to print a message for each state.

**Requirements:**
- Variant `Active` — carries the expiry timestamp (`i64`)
- Variant `Cancelled` — no data
- Variant `Expired` — carries the expiry timestamp (`i64`)

**Starter:**
```rust
enum SubscriptionStatus {
    // your variants here
}

fn describe_status(status: SubscriptionStatus) {
    match status {
        // handle each variant
    }
}

fn main() {
    describe_status(SubscriptionStatus::Active(1_700_000_000));
    describe_status(SubscriptionStatus::Cancelled);
    describe_status(SubscriptionStatus::Expired(1_600_000_000));
}
```

---

## Exercise 3 — Write a Payment Validation Function

Write a function that validates a payment attempt. It should return `Result<u64, String>`.

**Requirements:**
- Takes `amount: u64` and `balance: u64` as parameters
- Returns `Err` if amount is 0 (invalid payment)
- Returns `Err` if balance is less than amount (insufficient funds)
- Returns `Ok(amount)` if everything is valid

**Starter:**
```rust
fn validate_payment(amount: u64, balance: u64) -> Result<u64, String> {
    // your logic here
}

fn main() {
    match validate_payment(0, 1000) {
        Ok(a) => println!("Valid: {} lamports", a),
        Err(e) => println!("Error: {}", e),
    }

    match validate_payment(500, 200) {
        Ok(a) => println!("Valid: {} lamports", a),
        Err(e) => println!("Error: {}", e),
    }

    match validate_payment(100, 1000) {
        Ok(a) => println!("Valid: {} lamports", a),
        Err(e) => println!("Error: {}", e),
    }
}
```

---

## Exercise 4 — Implement a Trait

Define a `Describable` trait with a `describe` method that returns a `String`. Implement it for `SubscriptionAccount` from Exercise 1.

**Requirements:**
- Trait `Describable` has one method: `fn describe(&self) -> String`
- Implement it for `SubscriptionAccount`
- The describe output should include the amount and whether it is active

**Starter:**
```rust
struct SubscriptionAccount {
    amount: u64,
    is_active: bool,
    expires_at: i64,
}

trait Describable {
    // your trait definition
}

impl Describable for SubscriptionAccount {
    // your implementation
}

fn main() {
    let account = SubscriptionAccount {
        amount: 500_000,
        is_active: true,
        expires_at: 1_700_000_000,
    };
    println!("{}", account.describe());
}
```

---

## Stretch — Bring It Together

Combine Exercises 1–4. Create a `SubscriptionAccount` struct, add a status enum field using `SubscriptionStatus`, implement `Describable`, and write a function that returns `Option<SubscriptionAccount>` — returning `None` if the account would be invalid (zero amount).

This is the shape of real Anchor account code. You are writing the data model that will eventually live on-chain.
