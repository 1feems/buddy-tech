---
title: "Session 3 — Exercise"
description: "Guided coding exercise for ownership, borrowing, and references."
---

# Session 3 — Exercise

---

## Before You Start

**Concept you are practising:** Passing a `String` to multiple functions using references — without moving ownership

**What you need:**
- A Rust project ready — run `cargo new session-3-exercise` in your terminal, then open `src/main.rs`
- The lesson page open — use it if you get stuck

**This exercise should take:** 15–20 minutes

---

## What you're building

A program with three functions that all work with the same wallet name — without any of them taking ownership of it.

---

## Steps

Follow these one at a time. Do not skip ahead.

**1.** Write a function called `greet_wallet` that takes `name: &String` and prints:
```
Welcome, [name]
```

**2.** Write a function called `audit_wallet` that takes `name: &String` and prints the name in uppercase:
```
AUDITING: [NAME IN CAPS]
```

Use `.to_uppercase()` on the string.

**3.** Write a function called `close_wallet` that takes `name: &String` and prints:
```
Closing account for: [name]
```

**4.** In `main`, create a `String` variable:
```rust
let wallet_name = String::from("alice");
```

**5.** Call all three functions, passing `&wallet_name` each time:
```rust
greet_wallet(&wallet_name);
audit_wallet(&wallet_name);
close_wallet(&wallet_name);
```

**6.** After the three function calls, add:
```rust
println!("Original still valid: {}", wallet_name);
```

**7.** Run your code:
```bash
cargo run
```

If it compiles and prints all four lines — you used borrowing correctly.

> If you see "value moved here" — you passed the value without `&`. Add `&` to the call site.

> If you are stuck on step 1, re-read the **Borrowing with `&`** section on the lesson page.

---

## What success looks like

```text
Welcome, alice
AUDITING: ALICE
Closing account for: alice
Original still valid: alice
```

---

## Bonus Challenge — Mutable Borrow

Add a fourth function called `rename_wallet` that takes `name: &mut String` and appends `" (verified)"` to it using `.push_str()`.

Call it between `audit_wallet` and `close_wallet`. You will need to:
- Declare `wallet_name` as `mut`
- Pass `&mut wallet_name` to `rename_wallet`
- Make sure no other borrows of `wallet_name` are active at the same time

What happens if you try to call `greet_wallet(&wallet_name)` at the same time as you hold a `&mut` reference? Try it and read the compiler error.

---

## Outcome Check

You are ready to move on to Session 4 when you can check all three:

- [ ] I can explain the difference between passing a value and passing a reference — in plain English, without looking at the lesson
- [ ] I can pass the same `String` to multiple functions using `&` without getting a "value moved" error
- [ ] I can explain why Solana instruction handlers receive accounts as references rather than owned values
