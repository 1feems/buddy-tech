---
title: "Lesson 12 Synthesis — Closures and Iterators"
description: "Stub — no transcript yet. Key patterns for closures and iterators in Rust."
---

# Lesson 12 Synthesis — Closures and Iterators

> **No source yet.** This is a reference stub. This topic is not blocking the basic subscription contract — pull a new source only if you need it.

---

## Closures — anonymous functions

A closure is a function without a name. It can capture variables from the surrounding scope.

```rust
let double = |x| x * 2;
println!("{}", double(5));  // 10

let threshold = 100_000;  // captured from the outer scope
let is_valid = |amount: u64| amount >= threshold;
```

The `|x|` syntax is the closure — pipes instead of `fn name(x)`.

---

## Iterators — chainable sequence processing

```rust
let amounts = vec![500_000u64, 1_000_000, 250_000, 2_000_000];

// Find all amounts above 750,000
let large: Vec<u64> = amounts
    .iter()
    .filter(|&&a| a > 750_000)
    .copied()
    .collect();

// Sum all amounts
let total: u64 = amounts.iter().sum();
```

`.iter()` — start iterating
`.filter()` — keep only values matching a condition (closure)
`.map()` — transform each value (closure)
`.collect()` — gather results into a `Vec` or other collection
`.sum()` / `.fold()` — reduce to a single value

---

## Where you will encounter this

- **Off-chain TypeScript tests** — JavaScript uses closures and array methods the same way
- **Client code** — filtering accounts by type, mapping pubkeys to amounts
- **On-chain program** — occasionally when processing a list of values in a fixed-size array

---

## Where to study this when ready

Search YouTube for "Rust closures and iterators tutorial." Pull transcript and build full 5 pages for this lesson when it is blocking progress.
