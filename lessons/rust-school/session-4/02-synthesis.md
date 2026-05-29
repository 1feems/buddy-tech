# Session 4 — Collections, Enums & Error Handling — Synthesis

**Course:** Rust School
**Session:** 4
**Recording:** [Google Drive](https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing)
**Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-4-rust-collections-errors.txt`
**Added:** 2026-05-29

---

## 1. Overview

What was covered in plain language.

- `match` works like a switch statement but exhaustive — you must handle every possible case, or use `_` as a catch-all. Rust will not compile if you miss one
- `Vec<T>` stores a growable list of same-type values. Use `.get()` instead of `v[i]` for safe access — it returns `Option` instead of panicking on a bad index
- `String` vs `&str`: `String` is owned, heap-allocated, and can grow. `&str` is a borrowed reference to text stored in the binary. Use `String` for data you build or change at runtime
- `HashMap<K, V>` stores key-value pairs. Use `.entry(...).or_insert(...)` to set a default if the key does not exist yet
- `Option<T>` replaces `null` — a value is either `Some(value)` or `None`. You cannot use the inner value without handling both cases
- `Result<T, E>` replaces exceptions — an operation either returns `Ok(value)` or `Err(reason)`. Every Solana instruction handler returns `Result`

**Homework assigned:** Create vectors with `Vec::new()` and `vec![]`, use `.push()` and `.get()`, create a `HashMap` of accounts and balances, practice `entry().or_insert()`, read Rust docs for additional methods.

---

## 2. Why This Matters

Real programs need to store and look up data, model different states, and handle things going wrong. This session gives you the tools to do all three safely. `Option` eliminates null pointer bugs. `Result` eliminates silent failures. `Vec` and `HashMap` replace untyped data structures. These four types appear in virtually every Rust program and every Solana instruction handler.

---

## 3. What You Need Before Starting

- Session 2: variables, types, and basic syntax
- Session 3: ownership and borrowing — you need this to understand why `.get()` returns a reference and why `HashMap` takes ownership of inserted values

---

## 4. Key Terms

| Term | Meaning |
|---|---|
| `match` | Checks a value against multiple patterns. Every possible case must be handled or the code won't compile |
| Enum | A type that can be one of several named variants |
| `Vec<T>` | A growable list of values, all the same type. Like a resizable array |
| `.push()` | Adds a value to the end of a `Vec` |
| `.get(i)` | Returns `Option` for the value at index `i`. Does not panic if the index is out of range |
| `HashMap<K, V>` | A key-value store. Look up values by key |
| `.entry().or_insert()` | Checks if a key exists; inserts a default value if it does not |
| `Option<T>` | A value that is either `Some(value)` or `None`. Rust's replacement for null |
| `Some` | The `Option` variant that contains a value |
| `None` | The `Option` variant that contains nothing |
| `Result<T, E>` | An operation result: either `Ok(value)` on success or `Err(reason)` on failure |
| `Ok` | The `Result` variant for success |
| `Err` | The `Result` variant for failure, with a reason |
| `panic!` | Immediately stops the program. Used for unrecoverable bugs, not expected errors |
| Recoverable error | An expected failure (like insufficient funds) that should be handled with `Result` |
| Unrecoverable error | A programming bug (like out-of-bounds access) that should panic |

---

## 5. Summary

The session opened by introducing `match` — Rust's pattern matching expression. The instructor compared it to a switch statement, but with one critical difference: `match` is exhaustive. You cannot compile a `match` that misses a possible case. If you have an enum with three variants and only handle two of them, the compiler tells you before the program ever runs. The instructor showed how `_` acts as a catch-all for cases you don't need to handle individually — the equivalent of `default` in other languages. A student asked whether `match` could have a fallback, and the instructor confirmed that `_` does exactly that.

The collections portion of the session covered `Vec<T>` and `HashMap<K, V>`. A `Vec` is a growable list of values all of the same type — like an array that can expand at runtime. The instructor compared it to a shopping cart: it starts empty, and you add items as you go. The instructor showed how to push items in, and why `.get(i)` is safer than indexing directly with `v[i]`: direct indexing panics if the index is out of range, while `.get()` returns an `Option` you can handle cleanly. `HashMap` stores key-value pairs — the instructor built an accounts map with wallet names as keys and balances as values. The `.entry(...).or_insert(...)` pattern got special attention: it sets a default value if the key doesn't exist yet.

The second half of the session was dedicated to `Option` and `Result` — the two types Rust uses instead of null and exceptions. `Option<T>` represents a value that might or might not exist: it's either `Some(value)` or `None`. You cannot use the inner value without handling both cases. `Result<T, E>` represents an operation that might fail: it's either `Ok(value)` on success or `Err(reason)` on failure. The instructor drew a clear line between recoverable errors (use `Result`) and unrecoverable bugs (use `panic!`). A wallet with insufficient funds is expected and recoverable. Indexing a vector out of bounds is a programming bug that should panic.

The session closed with a mini project — a ledger and account manager — that used everything covered: a `HashMap` for balances, an enum for transaction types, a `Vec` for transaction history, and `Result` for transfer operations that can fail.

---

## 6. Worked Examples, Step by Step

### Example: `match` with an enum

**What the instructor typed:**

```rust
enum Color {
    Black,
    Spanish,
    American,
}

fn serve_food(color: Color) -> &'static str {
    match color {
        Color::Black   => "blackberry",
        Color::Spanish => "potato",
        Color::American => "salad",
    }
}
```

**What each part does:**

- `enum Color` — defines three possible variants
- `match color` — checks which variant `color` is
- Each arm (`Color::Black => ...`) — what to return for that case
- All three variants handled — the compiler requires this

**Why the instructor showed this:** To demonstrate that `match` is exhaustive — miss a case and it won't compile.

---

### Example: `Vec` with safe access

**What the instructor typed:**

```rust
let v = vec![2, 3, 4, 5];

// Safe access — returns Option
match v.get(2) {
    Some(third) => println!("The third element is {}", third),
    None        => println!("Value does not exist"),
}
```

**What each part does:**

- `vec![2, 3, 4, 5]` — creates a `Vec` with values already in it
- `.get(2)` — returns `Option<&i32>` for index 2. Does not panic
- `Some(third)` — the value exists; bind it to `third` and print
- `None` — the index was out of range; handle it cleanly

**Why the instructor showed this:** Direct indexing `v[100]` panics. `.get()` returns `Option` — the safe way.

---

### Example: `HashMap` with `entry().or_insert()`

**What the instructor typed:**

```rust
use std::collections::HashMap;

let mut accounts: HashMap<String, u64> = HashMap::new();
accounts.insert(String::from("Alice"), 10);
accounts.insert(String::from("Bob"), 12);

// Set a default if the key doesn't exist yet
accounts.entry(String::from("Carol")).or_insert(0);
```

**What each part does:**

- `HashMap::new()` — creates an empty map
- `.insert(key, value)` — adds or overwrites a key-value pair
- `.entry("Carol").or_insert(0)` — checks if "Carol" exists; inserts `0` if not

**Why the instructor showed this:** A common pattern when building ledgers or trackers — don't overwrite existing data, just set a starting value for new entries.

---

### Example: `Result` for recoverable errors

**What the instructor typed:**

```rust
fn transfer(balance: u64, amount: u64) -> Result<u64, String> {
    if amount > balance {
        Err(String::from("Insufficient funds"))
    } else {
        Ok(balance - amount)
    }
}

match transfer(100, 200) {
    Ok(new_balance)  => println!("New balance: {}", new_balance),
    Err(reason)      => println!("Transfer failed: {}", reason),
}
```

**What each part does:**

- `Result<u64, String>` — returns either a new balance or an error message
- `Err(...)` — the transfer fails; return the reason
- `Ok(...)` — the transfer succeeds; return the new balance
- `match` on the result — both cases must be handled

**Why the instructor showed this:** A failed transfer is not a bug — it is an expected outcome. `Result` handles it without crashing the program.

---

## 7. Key Concepts Covered

### `match` — exhaustive pattern matching

Every case must be handled. `_` is the catch-all for cases you don't need individually. Unlike switch, missing a case is a compile error, not a runtime surprise.

### `Vec<T>` — growable list

Use `Vec::new()` for an empty vec or `vec![...]` for one with initial values. Add with `.push()`. Access safely with `.get()` (returns `Option`). Direct `v[i]` indexing panics on out-of-range — only use it when you are certain the index is valid.

### `HashMap<K, V>` — key-value lookup

Import with `use std::collections::HashMap`. Insert with `.insert(key, value)`. Look up with `.get(key)` (returns `Option`). Use `.entry(key).or_insert(default)` to avoid overwriting existing entries.

### `Option<T>` — no null

A value is either `Some(thing)` or `None`. You cannot use it without handling both cases. `match` is the clean way to unwrap it. `Option` prevents the entire class of null pointer crashes.

### `Result<T, E>` — explicit error handling

An operation either worked (`Ok(value)`) or failed (`Err(reason)`). No exceptions that bubble up silently. Every Solana instruction returns `Result<(), ProgramError>`.

### Recoverable vs unrecoverable

Recoverable (use `Result`): the problem is expected and the program can continue — like a wallet with insufficient funds. Unrecoverable (use `panic!`): a bug the program cannot recover from — like accessing an index that doesn't exist.

---

## 8. Common Confusions

- **"`match` won't compile — what am I missing?"** — A variant is not handled. Add the missing arm or use `_` as a catch-all.
- **"Why does `.get()` return `Option` instead of the value?"** — Because the index might not exist. `.get()` forces you to handle both cases rather than panicking.
- **"When do I use `String` vs `&str`?"** — `String` for data you build or change at runtime (function returns, struct fields). `&str` for fixed text or function parameters that just need to read.
- **"What is `entry().or_insert()` for?"** — Setting a default value when a key does not exist yet. It does not overwrite an existing value.
- **"When should I use `panic!`?"** — Only for genuine programming bugs where continuing is unsafe. For expected failures, use `Result`.

---

## 9. Q&A

**Q: (From the recording) Does `match` work like a switch statement? Can it have a default or fallback value?**

A: Yes. `match` checks a value against multiple patterns and runs the matching branch. `_` acts as a catch-all fallback — like `default` in a switch. The key difference: Rust requires you to cover every possible case. If you miss one, the compiler tells you before the program runs.

---

## 10. Try This Before Moving On

1. Create a `Vec<u64>` with three values. Use `.get()` to safely access the first element. Print it if it exists.
2. Create a `HashMap<String, u64>` with two entries. Use `.entry().or_insert()` to add a third entry that does not exist yet.
3. Write a function that returns `Result<u64, String>`. Call it and handle both `Ok` and `Err` with `match`.

---

## 11. Connections

- **Homework:** Build a ledger using `HashMap` for balances, enums for transaction types, `Vec` for history, and `Result` for transfers
- **Next session:** Session 5 covers structs and `impl` blocks — how to model real data and attach behavior to it. This is the direct foundation for Solana account design

---

## 12. On-Chain Agent Payment Connection

Every Solana instruction handler returns `Result<(), ProgramError>`. The match-on-result pattern you practiced here is the structure of every Anchor program you will read and write. `Option` appears for optional accounts passed to instructions. `HashMap` is the mental model for on-chain account storage (though Solana uses PDAs rather than runtime HashMaps). An agent that receives payments must use `Result` to handle transfer failures gracefully — insufficient funds is a recoverable error, not a crash.

---

## 13. Source

- **Recording:** [Google Drive](https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing)
- **Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-4-rust-collections-errors.txt`
- **Course:** Rust School
- **Session:** 4
