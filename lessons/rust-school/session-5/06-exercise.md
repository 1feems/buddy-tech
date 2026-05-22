---
title: "Session 5 — Exercise"
description: "Guided coding exercise for structs, impl blocks, methods, and associated functions."
---

# Session 5 — Exercise

---

## Before You Start

**Concept you are practising:** Modelling data with structs and attaching behaviour with `impl` blocks

**What you need:**
- A Rust project ready — run `cargo new session-5-exercise` in your terminal, then open `src/main.rs`
- The lesson page open — use it if you get stuck

**This exercise should take:** 20–25 minutes

---

## What you're building

A `PaymentAccount` struct modelled after a real Solana account — with an owner, a balance, and an active flag — plus the methods to deposit, withdraw, and display it.

---

## Steps

Follow these one at a time. Do not skip ahead.

**1.** Define a struct called `PaymentAccount` with three fields:
- `owner` — type `String`
- `balance` — type `u64`
- `is_active` — type `bool`

Add `#[derive(Debug)]` above the struct so you can print it.

**2.** Write an `impl PaymentAccount` block. Inside it, add an associated function called `new` that takes `owner: String` and returns a `PaymentAccount` with balance `0` and `is_active: true`.

**3.** Add a method called `deposit` that takes `&mut self` and `amount: u64`. It should add `amount` to `self.balance`.

**4.** Add a method called `withdraw` that takes `&mut self` and `amount: u64` and returns `bool`. Rules:
- If the account is not active, print `"Account is closed"` and return `false`
- If `amount` is more than `self.balance`, print `"Insufficient funds"` and return `false`
- Otherwise subtract and return `true`

**5.** Add a method called `close` that takes `&mut self`. It should set `is_active` to `false` and print `"Account closed"`.

**6.** Add a method called `summary` that takes `&self` and prints:
```
[owner] | Balance: [balance] lamports | Active: [true/false]
```

**7.** In `main`, create two accounts and run through a realistic sequence:

```rust
fn main() {
    let mut account1 = PaymentAccount::new(String::from("alice"));
    let mut account2 = PaymentAccount::new(String::from("bob"));

    account1.deposit(10_000);
    account1.deposit(5_000);
    account1.withdraw(3_000);

    account2.deposit(2_000);
    account2.close();
    account2.withdraw(500);   // should be rejected — account is closed

    account1.summary();
    account2.summary();
}
```

**8.** Run your code:
```bash
cargo run
```

> If you see "cannot borrow as mutable" — check that your variable is declared with `let mut`.

> If you are stuck on step 2, re-read the **Associated Functions** section on the lesson page.
> If you are stuck on step 4, re-read the **Methods with `impl`** section.

---

## What success looks like

```text
Account is closed
alice | Balance: 12000 lamports | Active: true
bob | Balance: 2000 lamports | Active: false
```

---

## Bonus Challenge — Solana Connection

Add a method called `apply_fee(&mut self, fee: u64) -> bool` that deducts a fee before a transaction is allowed to proceed — similar to how Solana deducts transaction fees from the fee payer's account.

Then in `main`, call `apply_fee` before each `withdraw` and only proceed with the withdraw if `apply_fee` returned `true`.

---

## Outcome Check

You are ready to move on to Session 6 when you can check all three:

- [ ] I can write a struct with multiple fields and create instances using an associated function — without notes
- [ ] I can explain the difference between `&self` and `&mut self` — and when to use each
- [ ] I can explain why every Solana account is a Rust struct and what it means that field order is fixed on-chain
