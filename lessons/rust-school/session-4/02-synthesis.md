---
title: "Session 4 — Synthesis"
description: "What was covered in Session 4 — read this instead of rewatching the recording."
---

# Session 4 — Synthesis

**Recording:** [Google Drive](https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing)

---

## Overview

What was covered in this session — quick version. Read this instead of watching the recording.

- `match` works like a switch statement but exhaustive — you must handle every possible case, or use `_` as a catch-all. Rust will not compile if you miss one
- `Vec<T>` stores a growable list of same-type values. Use `.get()` instead of `v[i]` for safe access — it returns `Option` instead of panicking on a bad index
- Strings come in two forms: `String` (owned, heap, can grow) and `&str` (borrowed, fixed). Use `String` for data you build at runtime
- `HashMap<K, V>` stores key-value pairs. Use `.entry(...).or_insert(...)` to set a default if the key does not exist yet
- `Option<T>` replaces `null` — a value is either `Some(value)` or `None`. You cannot use it without handling both cases
- `Result<T, E>` replaces exceptions — an operation either returns `Ok(value)` or `Err(reason)`. Every Solana instruction handler returns `Result`

**Homework:** Create vectors with `Vec::new()` and `vec![]`, use `.push()` and `.get()`, create a `HashMap` of accounts and balances, practice `entry().or_insert()`, read Rust docs for additional methods.

---

## Summary

The session opened by introducing `match` — Rust's pattern matching expression. The instructor compared it to a switch statement, but with one critical difference: `match` is exhaustive. You cannot compile a `match` that misses a possible case. If you have an enum with three variants and only handle two of them, the compiler tells you before the program ever runs. The instructor showed how `_` acts as a catch-all for cases you don't need to handle individually — the equivalent of `default` in other languages. A student asked whether `match` could have a fallback, and the instructor confirmed that `_` does exactly that.

The collections portion of the session covered `Vec<T>` and `HashMap<K, V>`. A `Vec` is a growable list of values all of the same type — like an array that can expand at runtime. The instructor showed how to push items in, and why `.get(i)` is safer than indexing directly with `v[i]`: direct indexing panics if the index is out of range, while `.get()` returns an `Option` you can handle cleanly. `HashMap` stores key-value pairs — the instructor built a balances map with wallet addresses as keys and amounts as values. The `.entry(...).or_insert(...)` pattern got special attention: it sets a default value if the key doesn't exist yet, which is a common pattern when building ledgers or account trackers.

The second half of the session was dedicated to `Option` and `Result` — the two types Rust uses instead of null and exceptions. `Option<T>` represents a value that might or might not exist: it's either `Some(value)` or `None`. You cannot use the inner value without handling both cases. The instructor used the analogy of a vending machine slot — either there's something in it or there isn't. `Result<T, E>` represents an operation that might fail: it's either `Ok(value)` on success or `Err(reason)` on failure. The instructor drew a clear line between recoverable errors (use `Result`) and unrecoverable bugs (use `panic!`). A wallet with insufficient funds is expected and recoverable. Indexing a vector out of bounds is a programming bug that should panic.

The session closed with a mini project — a ledger and account manager that used everything covered: a `HashMap` for balances, an enum for transaction types, a `Vec` for transaction history, and `Result` for transfer operations that can fail. The instructor pointed directly at Solana: every instruction handler in a Solana program returns `Result<(), ProgramError>`. The match-on-result pattern you practiced here is the structure you will use in every Anchor program you read and write.

---

## The big idea

Rust eliminates two major sources of bugs that affect almost every other language: values that might be null, and errors that bubble up silently. Instead of null, Rust has `Option` — you must handle both the present and absent case. Instead of exceptions, Rust has `Result` — you must handle success and failure explicitly. Combined with collections that own their data and enums that name every possible state, this session covers the tools that make Rust programs reliable.

---

## Key concepts covered

### `match` — exhaustive pattern matching

Check a value against multiple cases. Every case must be handled — the compiler rejects incomplete matches.

```rust
match status {
    TransactionStatus::Confirmed => println!("Went through."),
    TransactionStatus::Pending   => println!("Still waiting."),
    TransactionStatus::Failed    => println!("Something went wrong."),
    // if you forget any variant, the compiler tells you
}
```

Use `_` as a catch-all for cases you do not need to handle individually.

### `Vec<T>` — growable lists

```rust
let mut wallets: Vec<String> = Vec::new();
wallets.push(String::from("Alice"));

// Safe access — returns Option, does not panic
match wallets.get(0) {
    Some(name) => println!("{}", name),
    None       => println!("not found"),
}
```

### `HashMap<K, V>` — key-value lookup

```rust
use std::collections::HashMap;

let mut balances: HashMap<String, u64> = HashMap::new();
balances.insert(String::from("Alice"), 5000);

// entry: set a default if the key does not exist
balances.entry(String::from("Bob")).or_insert(0);
```

### `Option<T>` — values that might not exist

Rust has no `null`. When something might not be there, the type is `Option`. You must handle both `Some` and `None`.

```rust
match balances.get("Carol") {
    Some(amount) => println!("Balance: {}", amount),
    None         => println!("Wallet not found"),
}
```

### `Result<T, E>` — operations that might fail

Instead of exceptions, functions that can fail return `Result`. `Ok` means it worked. `Err` means it did not — with a reason.

```rust
fn parse_amount(input: &str) -> Result<u64, String> {
    input.parse::<u64>().map_err(|e| e.to_string())
}

match parse_amount("1000") {
    Ok(amount)  => println!("Amount: {}", amount),
    Err(reason) => println!("Parse failed: {}", reason),
}
```

### Recoverable vs unrecoverable errors

- **Recoverable** — expected problems, use `Result`. Example: a wallet with insufficient funds.
- **Unrecoverable** — serious bugs, use `panic!`. Example: indexing a vector out of bounds.

---

## Q&A from students

**Q: Does `match` work like a switch statement? Can it have a default or fallback value?**

A: Yes. `match` checks a value against multiple patterns and runs the matching branch. `_` acts as a catch-all fallback — like `default` in a switch. The key difference from switch: Rust requires you to cover every possible case. If you miss one, the compiler tells you before the program ever runs.

---

## Moments worth remembering

- The instructor compared `Option` to a vending machine slot: either something is in it (`Some`) or it is empty (`None`)
- The ledger / account manager mini project used all of the session's concepts together: `HashMap` for balances, an enum for transaction types, a `Vec` for transaction history, `Result` for success or failure
- "A transaction may fail not because of a code bug, but because a wallet lacks funds. That kind of expected failure can be modeled with `Result`." — this is exactly how Solana programs work
- `.unwrap()` on an `Option` or `Result` is only safe when you are certain the value is `Some` or `Ok`. Using it carelessly causes panics in production

---

## Connections

Every Solana instruction handler returns `Result<(), ProgramError>`. The match-on-result pattern you practiced here is the structure of every Solana program you will read and write. `Option` appears for optional accounts passed to instructions. Enums appear for routing instructions. Session 4 is direct preparation for Anchor.
