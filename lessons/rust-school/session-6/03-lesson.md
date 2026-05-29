---
title: "Session 6 — Error Handling"
description: "How Rust handles things going wrong — panic, Result, the ? operator, and custom error types."
---

# Session 6 — Error Handling

**Type:** Language fundamentals
**Code Level:** Beginner — writing functions that return Result and propagate errors

---

## Overview

Every program you build will encounter something going wrong. A file that does not exist. A request that fails. A user who enters an invalid amount. How your program responds to those moments determines whether it is reliable or fragile.

Rust does not let you ignore errors. If a function can fail, it must return a `Result`. If you receive a `Result`, you must handle both outcomes. There is no silent failure.

Good software is not software that never fails. It is software that **fails safely and predictably**.

---

## Two Types of Error

### Unrecoverable errors — panic!

Some situations are so serious that the program cannot safely continue. Maybe a bug caused something impossible to happen, or a critical security rule was violated. In those cases, use `panic!`.

```rust
fn withdraw(balance: u64, amount: u64) {
    if amount > balance {
        panic!("Insufficient balance — program stopping");
    }
}
```

`panic!` stops the program immediately. The user sees an error. The process ends.

**When to use it:** Programming bugs, impossible states, critical security violations.
**When NOT to use it:** Anything a normal user might trigger — a wrong password, an empty field, an overdraft.

---

### Recoverable errors — Result<T, E>

Most failures are expected. A user tries to withdraw more than their balance. An API call times out. A file is missing. These are not bugs — they are normal situations that your program should handle and keep running.

Rust uses `Result<T, E>` for this:

```rust
fn withdraw(balance: u64, amount: u64) -> Result<u64, String> {
    if amount > balance {
        Err(String::from("Insufficient balance"))
    } else {
        Ok(balance - amount)
    }
}
```

- `Ok(balance - amount)` — the withdrawal worked. Returns the new balance.
- `Err(String::from(...))` — the withdrawal failed. Returns the reason.

To use the result:

```rust
match withdraw(100, 150) {
    Ok(new_balance) => println!("New balance: {}", new_balance),
    Err(reason)     => println!("Failed: {}", reason),
}
```

The program keeps running either way. You handle both outcomes.

---

## The ? Operator

When one function calls another that returns `Result`, you often need to propagate the error upward. Without `?` that means writing a `match` every time:

```rust
fn process_transaction(balance: u64, amount: u64) -> Result<u64, String> {
    let result = withdraw(balance, amount);
    let new_balance = match result {
        Ok(b)  => b,
        Err(e) => return Err(e),
    };
    println!("Transaction complete. Balance: {}", new_balance);
    Ok(new_balance)
}
```

With `?` this becomes:

```rust
fn process_transaction(balance: u64, amount: u64) -> Result<u64, String> {
    let new_balance = withdraw(balance, amount)?;
    println!("Transaction complete. Balance: {}", new_balance);
    Ok(new_balance)
}
```

The `?` does the same thing as the match above. If `withdraw` returns `Err`, the `?` immediately returns that error from `process_transaction`. If it returns `Ok`, execution continues with the unwrapped value.

**Rule:** Use `?` when you want to pass the error up to the caller. Use `match` when you want to handle it right here.

---

## Custom Error Enums

Returning `String` from errors works but causes problems on a real team:

- One developer writes `"insufficient balance"`
- Another writes `"Insufficient Balance"`
- A third writes `"low funds"`

Three different strings, all meaning the same thing. Hard to match on, hard to maintain.

The solution is a custom error enum:

```rust
enum BankError {
    InsufficientBalance,
    AccountNotFound,
}

fn withdraw(balance: u64, amount: u64) -> Result<u64, BankError> {
    if amount > balance {
        Err(BankError::InsufficientBalance)
    } else {
        Ok(balance - amount)
    }
}
```

Now every developer uses the same variants. The compiler catches typos. No more inconsistent strings.

---

## The thiserror Crate

`thiserror` is a Rust package (called a crate) that makes defining custom error types cleaner. It is widely used in production Rust codebases.

Add it to `Cargo.toml`:

```toml
[dependencies]
thiserror = "1"
```

Use it:

```rust
use thiserror::Error;

#[derive(Debug, Error)]
enum BankError {
    #[error("Insufficient balance")]
    InsufficientBalance,

    #[error("Account not found")]
    AccountNotFound,
}
```

The `#[error("...")]` attribute sets the human-readable message for each variant. When you print the error, it shows that message automatically.

**You do not need thiserror to write good error handling.** A plain enum works. `thiserror` just standardizes the format and is the convention in larger projects.

---

## Putting It All Together

```rust
use thiserror::Error;

#[derive(Debug, Error)]
enum BankError {
    #[error("Insufficient balance")]
    InsufficientBalance,
    #[error("Account not found")]
    AccountNotFound,
}

fn withdraw(balance: u64, amount: u64) -> Result<u64, BankError> {
    if amount > balance {
        Err(BankError::InsufficientBalance)
    } else {
        Ok(balance - amount)
    }
}

fn process_transaction(balance: u64, amount: u64) -> Result<u64, BankError> {
    let new_balance = withdraw(balance, amount)?;
    println!("Transaction complete. Balance: {}", new_balance);
    Ok(new_balance)
}

fn main() {
    match process_transaction(100, 150) {
        Ok(b)  => println!("Success. New balance: {}", b),
        Err(e) => println!("Error: {}", e),
    }
}
```

---

## Solana Connection

Every Solana instruction handler returns `Result<(), ProgramError>`. The `?` operator appears in virtually every Anchor program — it propagates errors from account checks, arithmetic, and cross-program calls. When an instruction returns `Err`, the entire transaction is reverted. Custom error enums defined with `#[error_code]` in Anchor appear in transaction logs so you can debug what went wrong. Every concept in this session maps directly to how Anchor programs are written.
