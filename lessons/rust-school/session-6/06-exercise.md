---
title: "Session 6 — Exercise"
description: "Guided coding exercise for error handling — panic, Result, ?, and custom error types."
---

# Session 6 — Exercise

---

## Before You Start

**Concept you are practising:** Error handling — knowing when to panic, when to return Result, how to use ?, and how to define custom error types

**What you need:**
- A Rust project ready — run `cargo new session-6-exercise` in your terminal, then open `src/main.rs`
- The lesson page open — use it if you get stuck

**This exercise should take:** 20–25 minutes

---

## Part 1 — panic! for the unrecoverable

Write a function called `check_admin` that takes a `role: &str` parameter. If the role is not `"admin"`, call `panic!` with a message saying access is denied.

Call it from `main` with a non-admin role and see what happens.

**Check:**

```rust
fn check_admin(role: &str) {
    if role != "admin" {
        panic!("Access denied — not an admin");
    }
    println!("Admin access granted");
}

fn main() {
    check_admin("user");  // program stops here
}
```

---

## Part 2 — Result for the recoverable

Write a `withdraw` function that takes `balance: u64` and `amount: u64`. If the amount is greater than the balance, return `Err`. If not, return `Ok` with the new balance. Return type: `Result<u64, String>`.

Call it from `main` and use `match` to handle both outcomes.

**Check:**

```rust
fn withdraw(balance: u64, amount: u64) -> Result<u64, String> {
    if amount > balance {
        Err(String::from("Insufficient balance"))
    } else {
        Ok(balance - amount)
    }
}

fn main() {
    match withdraw(100, 150) {
        Ok(new_balance) => println!("New balance: {}", new_balance),
        Err(reason)     => println!("Failed: {}", reason),
    }
}
```

---

## Part 3 — The ? operator

Write a second function called `process_payment` that calls `withdraw` internally. Use `?` instead of a `match` to propagate the error. `process_payment` should also return `Result<u64, String>`.

Call `process_payment` from `main` and match on the result.

**Check:**

```rust
fn process_payment(balance: u64, amount: u64) -> Result<u64, String> {
    let new_balance = withdraw(balance, amount)?;
    println!("Payment processed. New balance: {}", new_balance);
    Ok(new_balance)
}

fn main() {
    match process_payment(100, 150) {
        Ok(b)  => println!("Success: {}", b),
        Err(e) => println!("Error: {}", e),
    }
}
```

---

## Part 4 — Custom error enum

Replace the `String` in your error types with a custom `WalletError` enum. Add two variants: `InsufficientBalance` and `InvalidAmount` (for when amount is zero).

Update `withdraw` and `process_payment` to use `WalletError` instead of `String`.

**Check:**

```rust
enum WalletError {
    InsufficientBalance,
    InvalidAmount,
}

fn withdraw(balance: u64, amount: u64) -> Result<u64, WalletError> {
    if amount == 0 {
        return Err(WalletError::InvalidAmount);
    }
    if amount > balance {
        return Err(WalletError::InsufficientBalance);
    }
    Ok(balance - amount)
}
```

---

## Stretch — Add thiserror

Add `thiserror = "1"` to your `Cargo.toml` dependencies. Rewrite `WalletError` using `#[derive(Error)]` and give each variant an `#[error("...")]` message. Print the error with `println!("{}", e)` and confirm it shows your message.

```toml
[dependencies]
thiserror = "1"
```

```rust
use thiserror::Error;

#[derive(Debug, Error)]
enum WalletError {
    #[error("Insufficient balance")]
    InsufficientBalance,
    #[error("Amount must be greater than zero")]
    InvalidAmount,
}
```
