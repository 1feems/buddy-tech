# Session 4 — Collections, Enums & Error Handling

**Recording:** https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing

---

## String vs &str

These are both text, but they work differently.

| | `String` | `&str` |
|---|---|---|
| Lives on | Heap | Stack (usually) |
| Can change | Yes | No |
| Use when | You need to build or modify text | You're just reading text |

```rust
let greeting: &str = "Hello";              // fixed text, read-only
let name: String = String::from("Alice");  // text you can build on
let full = format!("{}, {}!", greeting, name); // "Hello, Alice!"
```

**Why this matters:** Function parameters in Rust often use `&str` because you're just reading. If you need to modify or return text, use `String`.

---

## Vec\<T\>

A `Vec` is a growable list — like an array, but it can get bigger or smaller.

```rust
let mut balances: Vec<u64> = Vec::new();
balances.push(1000);
balances.push(500);
balances.push(250);

for b in &balances {
    println!("{}", b);  // 1000, 500, 250
}
```

The `T` means "any type" — `Vec<u64>` is a list of numbers, `Vec<String>` is a list of text.

**Why this matters:** Solana programs often process lists of accounts or instructions. A `Vec` is how you hold that list.

---

## HashMap

A `HashMap` stores key-value pairs — like a dictionary. You look up a value by its key.

```rust
use std::collections::HashMap;

let mut wallet: HashMap<String, u64> = HashMap::new();
wallet.insert(String::from("Alice"), 1000);
wallet.insert(String::from("Bob"), 500);

let alice_balance = wallet.get("Alice"); // returns Some(1000)
```

**Why this matters:** When you need to look something up by name or ID rather than position, a HashMap is the tool.

---

## Enums

An enum is a type that can be one of several things — and only one at a time.

```rust
enum TransactionStatus {
    Pending,
    Confirmed,
    Failed,
}

let status = TransactionStatus::Confirmed;
```

Enums can also carry data:

```rust
enum Message {
    Transfer { to: String, amount: u64 },
    Burn { amount: u64 },
}
```

**Why this matters:** Solana instructions are often modeled as enums — each variant is a different action the program can take.

---

## Option

`Option` is a built-in enum for values that might not exist. Instead of crashing when something is missing, Rust makes you handle it.

```rust
let scores: HashMap<&str, u64> = HashMap::new();
let result = scores.get("Alice"); // Option<&u64>

match result {
    Some(score) => println!("Score: {}", score),
    None => println!("No score found"),
}
```

- `Some(value)` — the value exists
- `None` — nothing there

---

## Result

`Result` is for operations that can succeed or fail.

```rust
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("Cannot divide by zero"))
    } else {
        Ok(a / b)
    }
}

match divide(10.0, 2.0) {
    Ok(answer) => println!("Answer: {}", answer),
    Err(e) => println!("Error: {}", e),
}
```

- `Ok(value)` — it worked, here's the result
- `Err(message)` — it failed, here's why

**Why this matters:** Every Solana program instruction returns a `Result`. If something goes wrong on-chain, you return an `Err`. This is the error handling model you'll use constantly.
