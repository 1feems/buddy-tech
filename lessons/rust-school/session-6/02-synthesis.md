# Session 6 — Error Handling — Synthesis

**Course:** Rust School
**Session:** 6
**Recording:** Check Telegram group for session resources
**Instructor:** Sanjay
**Added:** 2026-05-29

---

## 1. Overview

What was covered in plain language.

- Good software is not software that never fails — it is software that fails safely and predictably
- There are two types of errors in Rust: unrecoverable (use `panic!`) and recoverable (use `Result`)
- `panic!` stops the program completely. Use it only when continuing would be unsafe — like a malicious actor accessing restricted functionality
- `Result<T, E>` represents either `Ok(value)` (success) or `Err(reason)` (failure). The program keeps running and you handle both cases
- The `?` operator propagates errors upward automatically — no need to write a full `match` every time
- Custom error enums replace inconsistent String errors and give every team member the same set of error types
- The `thiserror` crate is the production standard for defining error types cleanly

**Homework assigned:** Explore the IronCloud codebase and study how error handling is implemented in a real production Rust system

---

## 2. Why This Matters

Every program you write will eventually encounter failure. A user enters bad input, a file is missing, a balance runs dry. How you handle those moments determines whether your software is trustworthy or fragile. Rust makes you handle errors explicitly — you cannot ignore a `Result`. This is especially important for Solana programs, where every instruction can fail and unhandled errors mean corrupted state or lost funds.

---

## 3. What You Need Before Starting

- Session 4: `Result`, `Option`, and `match` — this session goes deeper on `Result` specifically
- Session 5: enums — custom error types are enums

---

## 4. Key Terms

| Term | Meaning |
|---|---|
| `panic!` | Stops the program immediately. For critical, unrecoverable situations only |
| Unrecoverable error | An error the program cannot continue from. Handled with `panic!` |
| Recoverable error | An expected failure the program can handle and keep running |
| `Result<T, E>` | Either `Ok(value)` on success or `Err(reason)` on failure |
| `Ok` | The success variant of `Result`. Contains the value |
| `Err` | The failure variant of `Result`. Contains the reason |
| `?` operator | Propagates an error upward automatically. Replaces repetitive `match` |
| Error propagation | Passing an error up to the calling function instead of handling it immediately |
| Custom error enum | An enum whose variants are specific error types, replacing string messages |
| `thiserror` crate | A Rust package for defining custom error types in a standard, clean way |

---

## 5. Summary

The session opened with a framing question: what does good software actually mean? The instructor's answer: good software is not software that never fails — it is software that fails safely and predictably. That is why Rust forces you to handle errors explicitly. You cannot silently ignore a failed operation.

The instructor introduced the two categories of error in Rust using a banking system example. An unrecoverable error is one where the program cannot safely continue — use `panic!`. A student trying to withdraw more than their balance in a way that suggests malicious activity might warrant a panic. A recoverable error is a normal expected failure — a user simply having insufficient funds is a recoverable situation, not a crash.

The `Result<T, E>` type was shown live. A `withdraw` function returns either `Ok(new_balance)` if the withdrawal succeeds, or `Err("Insufficient funds")` if it fails. In `main`, the caller uses `match` to handle both outcomes. The program keeps running either way. The instructor drew an analogy to front end API calls: when an API fails you handle the error and keep the UI alive — you do not crash the entire application.

The `?` operator came next. The instructor pointed out that writing a `match` on every `Result` becomes repetitive when you have multiple functions that can fail. The `?` operator replaces the `match` entirely — add `?` after a `Result`-returning call and it automatically propagates the error to the caller. A student confirmed: it is syntactic sugar that eliminates redundant code.

Custom error enums solved a different problem. Using `String` for error messages causes inconsistency across a team — one developer writes "transaction success", another writes "money sent successfully". An enum gives everyone the same set of named variants: `InsufficientBalance`, `AccountNotFound`. No more mismatched strings.

The session closed with the `thiserror` crate — a Rust package that makes defining those custom error enum types cleaner and more standard. The instructor noted that in enterprise and open source Rust projects `thiserror` is widely used, but passing an enum directly is equally valid.

---

## 6. Worked Examples, Step by Step

### Example: panic! for unrecoverable errors

**What the instructor showed:**

```rust
fn withdraw(balance: u64, amount: u64) {
    if amount > balance {
        panic!("Insufficient balance");
    }
    println!("Withdrew {}", amount);
}
```

**What each part does:**

- `panic!("Insufficient balance")` — stops the program completely if the condition is true
- No recovery is possible — the program exits

**Why the instructor showed this:** To demonstrate what unrecoverable means — the app stops. This is only appropriate for critical situations.

---

### Example: Result<T, E> for recoverable errors

**What the instructor showed:**

```rust
fn withdraw(balance: u64, amount: u64) -> Result<u64, String> {
    if amount > balance {
        Err(String::from("Insufficient balance"))
    } else {
        Ok(balance - amount)
    }
}

fn main() {
    let balance = 100;
    let amount = 150;

    match withdraw(balance, amount) {
        Ok(new_balance) => println!("New balance: {}", new_balance),
        Err(reason)     => println!("Transfer failed: {}", reason),
    }
}
```

**What each part does:**

- `Result<u64, String>` — returns either a new balance or an error message
- `Err(...)` — the withdrawal fails but the program keeps running
- `Ok(...)` — the withdrawal succeeds, returns the new balance
- `match` — forces you to handle both outcomes

**Why the instructor showed this:** The program does not crash. It handles the failure and continues.

---

### Example: The ? operator

**What the instructor showed:**

```rust
fn withdraw(balance: u64, amount: u64) -> Result<u64, String> {
    if amount > balance {
        return Err(String::from("Insufficient balance"));
    }
    Ok(balance - amount)
}

fn process_transaction(balance: u64, amount: u64) -> Result<u64, String> {
    let new_balance = withdraw(balance, amount)?;  // ? propagates the error
    println!("Transaction processed. New balance: {}", new_balance);
    Ok(new_balance)
}
```

**What each part does:**

- `withdraw(...)?` — if `withdraw` returns `Err`, the `?` immediately returns that error from `process_transaction` too
- No `match` needed in `process_transaction` — the error propagates automatically

**Why the instructor showed this:** Without `?`, every function that calls another function returning `Result` needs its own `match`. `?` eliminates that repetition.

---

### Example: Custom error enum

**What the instructor showed:**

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

**What each part does:**

- `BankError` enum — specific named variants instead of arbitrary strings
- `BankError::InsufficientBalance` — consistent, typed, and the same for every developer on the team

**Why the instructor showed this:** Strings cause inconsistency. Enums give everyone the same vocabulary.

---

## 7. Key Concepts Covered

### Panic vs Result

`panic!` crashes the program. Use it for bugs that should never happen in normal use — like a programmer mistake or a malicious action. `Result` is for expected failures — like insufficient funds. The program continues. You handle both outcomes.

### The ? operator

`?` replaces `match` when you want to propagate an error rather than handle it immediately. Add `?` after any `Result`-returning call. If it is `Err`, the function returns early with that error. If it is `Ok`, execution continues with the value.

### Custom error enums

Strings as error messages cause inconsistency across a codebase. Named enum variants enforce a shared vocabulary. `BankError::InsufficientBalance` is unambiguous. `"insufficient balance"`, `"Insufficient Balance"`, and `"low funds"` are not.

### thiserror crate

A widely used Rust package that makes defining custom error enums cleaner. Required as a dependency in `Cargo.toml`. Optional but standard in production Rust projects.

---

## 8. Common Confusions

- **"When do I use panic! vs Result?"** — `panic!` for genuine bugs and critical security violations. `Result` for anything a normal user might trigger.
- **"What does ? actually do?"** — If the Result is `Err`, it returns that `Err` from the current function immediately. If it is `Ok`, it unwraps the value and continues.
- **"Can I use ? in main?"** — Yes, if `main` returns `Result`. Change `fn main()` to `fn main() -> Result<(), Box<dyn std::error::Error>>`.
- **"Why not just use String for errors?"** — Strings are inconsistent. Different developers write different messages. Enum variants are typed and uniform.
- **"Is thiserror required?"** — No. You can use a plain enum directly. `thiserror` just makes the definition cleaner.

---

## 9. Q&A

**Q: Why do we use the thiserror crate? Why can't we just pass the enum directly?**

A: You can absolutely pass the enum directly — it works the same way. The instructor showed thiserror to make students aware it exists. In enterprise and open source Rust projects thiserror is widely used because it standardizes how error types are defined. Since the bootcamp ends with building an application, knowing about thiserror is useful. But a plain enum is completely valid.

---

## 10. Try This Before Moving On

1. Write a `withdraw` function that returns `Result<u64, String>`. Call it with an amount greater than the balance and handle both `Ok` and `Err`.
2. Replace the `String` error with a custom `BankError` enum with at least two variants.
3. Write a second function that calls `withdraw` and uses `?` to propagate the error instead of matching on it.

---

## 11. Connections

- **Homework:** Explore the IronCloud codebase — find where `Result`, `?`, and custom error types are used in real production Rust code
- **Next:** Phase 2 — Solana programs. Every Anchor instruction handler returns `Result`. Everything from this session applies directly.

---

## 12. On-Chain Agent Payment Connection

Every Solana instruction handler returns `Result<(), ProgramError>`. The `?` operator appears in virtually every Anchor program — it propagates errors from account validation, arithmetic, and CPI calls. A payment agent must return `Err` when a transfer fails rather than panicking, so the transaction reverts cleanly. Custom error enums (`#[error_code]` in Anchor) are the standard way to define program-specific errors that appear in transaction logs. Every concept from this session is used directly in Anchor programs.

---

## 13. Source

- **Recording:** Check Telegram group for session resources
- **Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-6-error-handling.txt`
- **Instructor:** Sanjay
- **Course:** Rust School
- **Session:** 6
