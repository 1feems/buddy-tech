# Session 2 — Rust Basics

**Recording:** https://drive.google.com/file/d/1jWbTlXqF8Z_VzeLJGISgqRaxj_aFt4dx/view?usp=sharing

---

## Variables

A variable is a named box that holds a value. In Rust, variables are **locked by default** — once you set a value, you can't change it unless you say so.

```rust
let balance = 100;       // locked — can't change this
let mut balance = 100;   // mut means mutable — now you can change it
balance = 150;           // works because of mut
```

**Why this matters:** In a Solana program, account balances are state that gets updated. You'll control exactly which values can change and which can't — using `let` vs `let mut`.

---

## Loops

A loop runs the same block of code over and over. Rust has three kinds:

```rust
// loop — runs forever until you break out
loop {
    println!("running");
    break; // stop the loop
}

// while — runs as long as a condition is true
let mut count = 0;
while count < 5 {
    count += 1;
}

// for — loops over a list or range
for i in 0..5 {
    println!("{}", i); // prints 0, 1, 2, 3, 4
}
```

**Why this matters:** You'll use loops to process lists of transactions or accounts in Solana programs.

---

## Functions

A function is a named block of code you can run by calling its name. You write it once and use it anywhere.

```rust
fn greet(name: &str) {
    println!("Hello, {}!", name);
}

fn add(a: i32, b: i32) -> i32 {
    a + b  // no semicolon = this is the return value
}
```

- `fn` — declares a function
- The types of inputs and outputs are required — Rust won't guess
- The last line without a semicolon is what gets returned

**Why this matters:** Every Solana instruction is basically a function. Understanding how functions take inputs and return outputs is the foundation.

---

## Data Types

Rust needs to know exactly what kind of data every variable holds. It won't guess.

| Type | What it is | Example |
|---|---|---|
| `i32` | Whole number (can be negative) | `-5`, `42` |
| `u64` | Whole number, no negatives | `1000000` — used for token amounts |
| `f64` | Decimal number | `3.14` |
| `bool` | True or false | `true`, `false` |
| `String` | Text you can change | `String::from("hello")` |
| `&str` | Text you're just reading | `"hello"` |

```rust
let amount: u64 = 1_000_000; // token amount in lamports
let is_active: bool = true;
let label: &str = "wallet";
```

**Why this matters:** Solana uses `u64` for all token amounts. Getting the types right is not optional — Rust won't compile if they're wrong.
