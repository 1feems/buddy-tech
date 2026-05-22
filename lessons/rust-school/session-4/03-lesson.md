---
title: "Session 4 — Collections, Enums & Error Handling"
description: "How Rust stores groups of data, models different states, and handles things that can go wrong."
---

# Session 4 — Collections, Enums & Error Handling

**Type:** Data structures + error handling
**Code Level:** Intermediate — building programs with multiple data types

---

## Overview

Learn how Rust stores groups of data, models different states, and handles missing values or errors safely. This lesson introduces collections like vectors and HashMaps, then connects them with enums, pattern matching, `Option`, and `Result` for more reliable program design.

> **Recording:** https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing

---

## Why This Matters

Real programs don't just work with one value at a time. They track lists of accounts, look up balances by name, model whether a transaction succeeded or failed. This session gives you the tools to do all of that.

**Rust relevance:** `Vec`, `HashMap`, `Option`, and `Result` appear in nearly every Rust program. Understanding them is the difference between reading Rust code with confidence and getting stuck on every function signature.

**Solana relevance:** Solana programs use all of these: vectors for account lists, enums for instruction types, `Option` for optional account fields, `Result` for every instruction handler return value.

---

## Core Concept

Rust replaces two common sources of bugs with explicit types:

- **No `null`** — instead of a value that might be null and crash your program, Rust uses `Option`. You must handle both cases.
- **No exceptions** — instead of errors that bubble up silently, Rust uses `Result`. You must handle success and failure explicitly.

Combined with collections that own their data and enums that name every possible state, this session covers the tools that make Rust programs reliable.

---

## Mental Model

**`Vec`** — A stack of identical trays. You can add more trays at any time, but every tray must be the same size and shape.

**`HashMap`** — A contacts list. Search by name, get back a phone number. No scrolling — just look up the key.

**Enums** — A traffic light. It can only ever be Red, Yellow, or Green. Rust forces you to handle every state — you can't accidentally forget to handle Red.

**`Option`** — A vending machine slot. Either there's something in it (`Some`) or it's empty (`None`).

**`Result`** — Submitting a payment. It either went through (`Ok`) or failed with a reason (`Err`).

---

## Key Concepts

### Pattern Matching with `match`

`match` lets you check a value against multiple possible patterns and run the right branch. Rust requires you to cover every possible case — if you miss one, the compiler tells you. The `_` pattern acts as a catch-all.

### `Vec<T>` — Growable Lists

A `Vec` stores multiple values of the same type in order. It can grow and shrink. When a `Vec` goes out of scope, it and all its values are dropped.

Access by index starts at zero. Use `.get()` instead of `v[i]` when you're not sure the index exists — `.get()` returns `Option`, forcing you to handle the missing case.

### `String` vs `&str`

- `String` — owned, heap-allocated, can grow and change
- `&str` — borrowed, fixed, usually points to text in the program binary

Use `&str` for fixed text that doesn't need to change. Use `String` when you're building or modifying text at runtime.

### `HashMap<K, V>` — Key-Value Lookup

A `HashMap` stores pairs of keys and values. Give it a key, get back a value. Keys and values can be any type.

The `.entry()` API lets you check if a key exists and insert a default if it doesn't — useful for initializing account balances.

### Generics

You've already seen generic syntax: `Vec<T>`, `HashMap<K, V>`, `Option<T>`, `Result<T, E>`. The type in angle brackets is a placeholder — it means "this collection/type works with any type you put here." `Vec<i32>` is a list of integers. `Vec<String>` is a list of strings.

### Enums

An enum defines a type that can be one of several named variants. Combine with `match` to handle each case. Rust enforces that every variant is handled — no forgotten cases.

### `Option<T>` — Values That Might Not Exist

```rust
enum Option<T> {
    Some(T),
    None,
}
```

Rust has no `null`. When a value might not be there, the type is `Option<T>`. You can't use the value without unwrapping — which forces you to handle the missing case.

### `Result<T, E>` — Operations That Might Fail

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

Instead of exceptions, Rust uses `Result`. Every instruction handler in a Solana program returns `Result`. If something goes wrong, you return `Err` with a reason. If it succeeds, you return `Ok` with the value.

### Recoverable vs Unrecoverable Errors

- **Recoverable** — expected problems the program can handle, like a missing account or insufficient balance. Use `Result`.
- **Unrecoverable** — serious bugs, like indexing outside a vector's bounds. Use `panic!` — this crashes the program intentionally rather than continuing in an invalid state.

---

## Syntax Breakdown

```rust
// Vec
let mut wallets: Vec<String> = Vec::new();
wallets.push(String::from("Alice"));
wallets.push(String::from("Bob"));

// Access safely with .get() — returns Option
match wallets.get(0) {
    Some(name) => println!("{}", name),
    None       => println!("not found"),
}

// HashMap
use std::collections::HashMap;
let mut balances: HashMap<String, u64> = HashMap::new();
balances.insert(String::from("Alice"), 5000);
balances.entry(String::from("Bob")).or_insert(0);  // insert 0 if Bob doesn't exist

// Enum + match
#[derive(Debug)]
enum TransactionStatus {
    Confirmed,
    Pending,
    Failed,
}
let status = TransactionStatus::Confirmed;
match status {
    TransactionStatus::Confirmed => println!("Went through."),
    TransactionStatus::Pending   => println!("Still waiting."),
    TransactionStatus::Failed    => println!("Something went wrong."),
}

// Option
let balance = balances.get("Carol");   // returns Option<&u64>
match balance {
    Some(amount) => println!("Balance: {}", amount),
    None         => println!("Wallet not found"),
}

// Result
fn parse_amount(input: &str) -> Result<u64, String> {
    input.parse::<u64>().map_err(|e| e.to_string())
}
match parse_amount("1000") {
    Ok(amount)  => println!("Amount: {}", amount),
    Err(reason) => println!("Parse failed: {}", reason),
}
```

---

## Step-by-Step Walkthrough

Tracing a balance lookup:

```rust
let mut balances: HashMap<String, u64> = HashMap::new();
balances.insert(String::from("Alice"), 5000);

let result = balances.get("Alice");   // returns Option<&u64>
```

1. `balances.get("Alice")` searches the map for the key `"Alice"`
2. Found → returns `Some(&5000)` — a reference to the value
3. Not found → returns `None`
4. `match result` forces you to handle both cases before the compiler is satisfied
5. You can't accidentally use the value without checking it exists

---

## Important Rules

- All values in a `Vec` must be the same type
- `Vec` indexes start at zero — use `.get()` for safe access
- `HashMap` keys must be unique — inserting the same key twice overwrites the value
- `match` must be exhaustive — cover every variant or add `_` as a catch-all
- `Option` and `Result` must be matched or explicitly unwrapped before you can use the inner value

---

## Common Mistakes

**Indexing a Vec without checking bounds:**
```rust
let v = vec![1, 2, 3];
let x = v[10];  // ❌ panics at runtime — index out of bounds
let x = v.get(10);  // ✅ returns None instead of panicking
```

**Calling `.unwrap()` without thinking:**
```rust
let balance = balances.get("Alice").unwrap();  // ❌ panics if Alice doesn't exist
```
Only use `.unwrap()` when you are certain the value is `Some`. Otherwise, use `match` or `.unwrap_or()`.

**Forgetting to import HashMap:**
```rust
// ❌ — HashMap is not in the prelude
let mut map = HashMap::new();

// ✅
use std::collections::HashMap;
let mut map = HashMap::new();
```

**Non-exhaustive match:**
```rust
match status {
    TransactionStatus::Confirmed => println!("done"),
    // ❌ missing Pending and Failed — compiler error
}
```

---

## Rust + Solana Engineering Relevance

- **`Result` is mandatory in Solana** — Every Solana instruction handler returns `Result<(), ProgramError>`. If you return `Err(...)`, the transaction fails cleanly. If you let a panic slip through, the runtime has to clean up the mess.
- **`Option` for optional accounts** — Some Solana instructions accept optional accounts. These arrive as `Option<AccountInfo>`. You must check `Some` or `None` before using them.
- **Enums for instruction types** — Solana programs route logic by matching on an instruction enum. The `match` exhaustiveness guarantee means you can't add a new instruction type and forget to handle it.
- **`HashMap` for off-chain tooling** — Client-side code that tracks accounts, balances, or metadata commonly uses `HashMap`.

---

## Production Engineering Insight

`Option` and `Result` force error handling to be **visible in the type signature.** A function that returns `Result<u64, String>` is telling you: "this can fail, and here's what failure looks like." You can't call it and ignore the failure case — the compiler requires you to handle it. In production Solana programs, this property is critical: unhandled failures silently drain accounts or corrupt state.

---

## Mini Exercise

Build a small account tracker:
1. Create a `HashMap<String, u64>` for account names and balances
2. Insert two accounts
3. Use `.get()` and `match` to print a balance — handle the case where the account doesn't exist
4. Create an enum with three transaction states and `match` on it

---

## Solana Reflection

A Solana instruction handler receives accounts as a list. Sometimes an account is optional — it may or may not be passed. Why is `Option<AccountInfo>` a better type for that than just `AccountInfo`, and what would go wrong if you used the wrong type?

---

## Key Takeaways

- `Vec` stores growable lists of same-type values — use `.get()` for safe access
- `HashMap` stores key-value pairs — look up by key, not by position
- Enums name the possible states — `match` handles each one, and the compiler enforces completeness
- `Option` replaces `null` — `Some(value)` or `None`, always handled explicitly
- `Result` replaces exceptions — `Ok(value)` or `Err(reason)`, always handled explicitly
- Rust encourages explicit error handling instead of hidden failure

---

## Vocabulary

| Term | Meaning |
|---|---|
| `Vec<T>` | A growable list of values of type T |
| `HashMap<K, V>` | A key-value lookup table |
| Enum | A type that can be one of several named variants |
| Pattern matching | Using `match` to handle different possible values |
| `Option<T>` | A value that is either `Some(T)` or `None` |
| `Result<T, E>` | An operation that either succeeded (`Ok`) or failed (`Err`) |
| Panic | An unrecoverable error — crashes the program intentionally |
| Exhaustive | Handling every possible case in a `match` |

---

## Connection to Future Lessons

- **Solana programs** — Every Solana instruction handler returns `Result`. Collections and enums are core to how programs model accounts and instructions.
- **Anchor framework** — Anchor uses enums for instruction routing and `Result` for every handler. Session 4 is direct preparation for reading and writing Anchor code.
