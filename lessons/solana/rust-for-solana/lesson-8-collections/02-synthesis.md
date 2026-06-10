---
title: "Lesson 8 Synthesis — Collections"
description: "Stub — no transcript yet. Key collection types and their relevance to the subscription contract."
---

# Lesson 8 Synthesis — Collections

> **No source yet.** This is a reference stub. Pull a YouTube video on Rust collections when this topic blocks contract progress. For the basic subscription contract, this lesson is not yet required.

---

## The core idea

Collections let you store a variable number of values. The three you will encounter most:

**`Vec<T>` — a growable list**
```rust
let mut subscribers: Vec<Pubkey> = Vec::new();
subscribers.push(wallet_address);
```

**`HashMap<K, V>` — key-value pairs**
```rust
use std::collections::HashMap;
let mut balances: HashMap<Pubkey, u64> = HashMap::new();
balances.insert(wallet, 1_000_000);
```

**`BTreeMap<K, V>` — sorted key-value pairs**
Preferred on-chain when you need sorted iteration. `HashMap` is not deterministic across environments.

---

## The on-chain constraint

Solana accounts have **fixed size** — you must declare how much space you need when the account is created. A `Vec<T>` stored on-chain must be pre-allocated:

```rust
#[account(
    init,
    payer = user,
    space = 8 + 4 + (32 * 100),  // discriminator + vec len + 100 pubkeys max
)]
pub subscriber_list: Account<'info, SubscriberList>,
```

If you fill it beyond the allocated space, the transaction fails. This is why the simple subscription contract uses one `SubscriptionAccount` per subscriber rather than a list — no pre-allocation needed.

---

## When you need this

- Storing multiple allowed recipients for a payment plan
- An admin list for a program
- Lookup tables in off-chain tests

For the basic contract: **not yet needed.** Each subscriber has their own account derived from their wallet address (a PDA).

---

## Where to study this when ready

Search YouTube for "Rust Vec and HashMap tutorial" — look for a video under 30 minutes. Pull the transcript and build this lesson fully when collections are blocking your contract work.
