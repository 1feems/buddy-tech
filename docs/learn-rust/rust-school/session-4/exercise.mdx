---
title: "Session 4 — Exercise"
description: "Guided coding exercise for Vec, HashMap, enums, Option, and Result."
---

# Session 4 — Exercise

---

## Before You Start

**Concept you are practising:** Storing data in collections, modelling states with enums, and handling missing values and errors explicitly

**What you need:**
- A Rust project ready — run `cargo new session-4-exercise` in your terminal, then open `src/main.rs`
- The lesson page open — use it if you get stuck

**This exercise should take:** 20–25 minutes

---

## What you're building

A small on-chain ledger simulator: a `HashMap` of wallet balances, an enum for transaction status, and a function that processes a transfer and returns a `Result`.

---

## Steps

Follow these one at a time. Do not skip ahead.

**1.** At the top of `src/main.rs`, add the import for `HashMap`:
```rust
use std::collections::HashMap;
```

**2.** Define an enum for transaction status. Give it three variants:
```rust
#[derive(Debug)]
enum TxStatus {
    Confirmed,
    Pending,
    Failed,
}
```

**3.** Write a function called `transfer` that takes:
- `balances: &mut HashMap<String, u64>`
- `from: &str`
- `to: &str`
- `amount: u64`

And returns `Result<TxStatus, String>`.

Inside the function:
- Look up the `from` balance. If the account does not exist, return `Err("Account not found".to_string())`
- If the balance is too low, return `Err("Insufficient funds".to_string())`
- Otherwise subtract from the sender, add to the receiver (use `.entry().or_insert(0)`), and return `Ok(TxStatus::Confirmed)`

> If you are stuck, re-read the **`HashMap`** and **`Result`** sections on the lesson page.

**4.** In `main`, create a `HashMap` and insert two starting balances:
```rust
let mut balances: HashMap<String, u64> = HashMap::new();
balances.insert(String::from("alice"), 5000);
balances.insert(String::from("bob"), 1000);
```

**5.** Call `transfer` for a valid transaction (alice sends 500 to bob) and use `match` to print the result:
```rust
match transfer(&mut balances, "alice", "bob", 500) {
    Ok(status)  => println!("Transfer result: {:?}", status),
    Err(reason) => println!("Transfer failed: {}", reason),
}
```

**6.** Call `transfer` again for an invalid transaction — try to send more than alice's balance. Use `match` again.

**7.** Print the final balances by iterating over the `HashMap`:
```rust
for (name, balance) in &balances {
    println!("{}: {} lamports", name, balance);
}
```

**8.** Run your code:
```bash
cargo run
```

> If you see a compiler error about `match` not being exhaustive — you missed a variant. Add `_` as a catch-all or handle the missing variant.

---

## What success looks like

```text
Transfer result: Confirmed
Transfer failed: Insufficient funds
alice: 4500 lamports
bob: 1500 lamports
```

(HashMap order may vary — that is normal.)

---

## Bonus Challenge

Add a `Vec<String>` that acts as a transaction log. Each time `transfer` is called — success or failure — push a description of what happened into the log. After all transfers, print the full log.

---

## Outcome Check

You are ready to move on to Session 5 when you can check all three:

- [ ] I can write a function that returns `Result` and handle both `Ok` and `Err` with `match` — without notes
- [ ] I can explain why Rust uses `Option` instead of `null` — and what would go wrong if it used `null` instead
- [ ] I can explain how `Result` shows up in every Solana instruction handler — and what happens when you return `Err`
