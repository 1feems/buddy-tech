---
title: "Session 2 — Exercise"
description: "Guided coding exercise for variables, types, functions, and loops."
---

# Session 2 — Exercise

---

## Before You Start

**Concept you are practising:** Variables, types, functions, and loops — the four building blocks of every Rust program

**What you need:**
- A Rust project ready — run `cargo new session-2-exercise` in your terminal, then open `src/main.rs`
- The lesson page open — use it if you get stuck

**This exercise should take:** 15–20 minutes

---

## What you're building

A small account summary tool: a function called `print_account` that takes a name and a balance, and a loop that calls it three times with different values.

---

## Steps

Follow these one at a time. Do not skip ahead.

**1.** Open `src/main.rs` ** and delete everything inside the `main` function so you have a clean slate.

**2.** Write a function called `print_account` above `main`. It should take two parameters:
- `name` with type `&str`
- `balance` with type `u64`

It should print one line like this:
```
Account: alice | Balance: 5000 lamports
```

Use `println!` with `{}` placeholders.

**3.** Inside `main`, declare a constant for the lamport conversion rate:
```rust
const LAMPORTS_PER_SOL: u64 = 1_000_000_000;
```

**4.** Create a `Vec` of three tuples — each holding a name and a balance:
```rust
let accounts = vec![
    ("alice", 5000_u64),
    ("bob",   2500_u64),
    ("carol", 0_u64),
];
```

**5.** Write a `for` loop that goes through each account and calls `print_account` with its name and balance.

**6.** Run your code:
```bash
cargo run
```

**7.** Add one more step inside the loop: if the balance is `0`, also print `"  ⚠ Zero balance"` on the next line. Use an `if` statement inside the loop.

> If you see a compiler error — read it carefully. Rust errors name the exact line and explain what went wrong. Fix one error at a time.

> If you are stuck on step 2, re-read the **Functions** section on the lesson page.
> If you are stuck on step 5, re-read the **Loops** section on the lesson page.

---

## What success looks like

```text
Account: alice | Balance: 5000 lamports
Account: bob | Balance: 2500 lamports
Account: carol | Balance: 0 lamports
  ⚠ Zero balance
```

---

## Bonus Challenge

Change the function to also print the balance in SOL (not lamports). Divide the `u64` lamport balance by `LAMPORTS_PER_SOL` to get the SOL amount.

Why might this not work perfectly for all balances? What type would you need if you wanted decimal precision?

---

## Outcome Check

You are ready to move on to Session 3 when you can check all three:

- [ ] I can write a function that takes typed parameters and returns nothing — from scratch, without notes
- [ ] I can explain why `u64` is the right type for lamport balances — not `i32`
- [ ] I can write a `for` loop over a list and use `if` inside it
