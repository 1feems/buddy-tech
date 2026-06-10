---
title: "Lesson 2 Synthesis — Rust 101 for Solana Developers"
description: "Key ideas from the Rust 101 lesson, organized by concept."
---

# Lesson 2 Synthesis — Rust 101 for Solana Developers

---

## Why Rust for Solana?

Solana programs are written in Rust. Three reasons this matters:

1. **Performance** — Rust runs as fast as C/C++. Solana processes thousands of transactions per second. The language has to keep up.
2. **Memory safety** — Rust catches memory bugs at compile time. No garbage collector, no runtime crashes, no silent corruption of on-chain data.
3. **Concurrency safety** — Rust's ownership model eliminates data races. This is enforced by the compiler, not by programmer discipline.

---

## Variables and Mutability

All variables in Rust are **immutable by default**.

```rust
let x = 5;          // immutable — cannot be changed
let mut y = 5;      // mutable — can be changed
y = 15;             // allowed
const MAX: u32 = 100_000;  // constant — must have explicit type
```

Why immutable by default? It forces you to be explicit about what changes. In a financial program, this matters — you want to know exactly which values are allowed to change.

---

## Data Types

Rust is strongly typed. Every value has a known type at compile time.

| Type | Example | Notes |
|---|---|---|
| `u8`, `u16`, `u32`, `u64` | `let amount: u64 = 1000` | Unsigned integers — positive only |
| `i8`, `i16`, `i32`, `i64` | `let delta: i64 = -5` | Signed integers — positive and negative |
| `f32`, `f64` | `let price: f64 = 1.5` | Floating point numbers |
| `bool` | `let active: bool = true` | True or false |
| `char` | `let c: char = 'A'` | Single character |
| Array | `let arr: [i32; 3] = [1, 2, 3]` | Fixed size, same type |
| Tuple | `let t = (42, 3.14, true)` | Fixed size, mixed types |

**Solana connection:** Every field in your subscription account struct uses one of these types — `u64` for payment amounts, `bool` for `is_active`, `i64` for expiry timestamps.

---

## Strings

Two string types in Rust:

- **`String`** — owned, heap-allocated, growable. Use when you need to build or modify a string.
- **`&str`** — borrowed string slice. A read-only view into a string. Use when you just need to read it.

```rust
let mut s = String::from("hello");
s.push_str(", world");           // works — s is owned and mutable
let slice: &str = &s[0..5];      // "hello" — read-only view
```

---

## Control Flow

```rust
// if / else
if x > 5 { println!("big") } else { println!("small") }

// assign from if
let result = if x > 5 { 10 } else { 0 };

// loop (break to exit)
loop { if done { break; } }

// while
while n > 0 { n -= 1; }

// for range
for i in 0..10 { println!("{}", i); }

// match (like switch, but exhaustive)
match number {
    1 => println!("one"),
    2 => println!("two"),
    _ => println!("other"),   // wildcard — must cover all cases
}
```

**Solana connection:** `match` is used constantly in Anchor — matching on `Result`, `Option`, error codes, and account states.

---

## Functions

```rust
fn add(a: i32, b: i32) -> i32 {
    return a + b;    // explicit return
}

fn square(x: i32) -> i32 {
    x * x            // implicit return — last expression, no semicolon
}
```

Parameters must have explicit types. Return type goes after `->`. The last expression in a function is returned automatically if there is no semicolon.

---

## Structs

A struct groups related data under one name.

```rust
struct User {
    username: String,
    email: String,
    active: bool,
}

let user1 = User {
    username: String::from("alice"),
    email: String::from("alice@example.com"),
    active: true,
};
```

**Solana connection:** Every Solana data account is a struct. The `SubscriptionAccount` struct contains `subscriber: [u8; 32]`, `amount: u64`, `is_active: bool`, `expires_at: i64`.

---

## Enums

Enums define a type that can be one of several variants. Variants can carry data.

```rust
enum IpAddr {
    V4(u8, u8, u8, u8),   // variant with four values
    V6(String),             // variant with a string
    Unknown,                // variant with no data
}

let home = IpAddr::V4(127, 0, 0, 1);
```

**Solana connection:** Subscription state is an enum — `Active | Cancelled | Expired`. Error codes are enums — `InvalidPlan | InsufficientFunds | NotSubscribed`.

---

## Ownership — The Three Rules

1. Every value has exactly one owner
2. There can only be one owner at a time
3. When the owner goes out of scope, the value is dropped (memory freed)

```rust
let s3 = String::from("block");
{
    let s4 = s3;          // ownership moves from s3 to s4
    println!("{}", s4);   // s4 is valid here
}                         // s4 dropped — memory freed
println!("{}", s3);       // ERROR — s3 no longer valid
```

No garbage collector. Rust knows exactly when memory is freed because ownership is tracked at compile time.

---

## References and Borrowing

References let you use a value without taking ownership.

```rust
// Immutable reference — read-only view
fn calculate_length(s: &String) -> usize {
    s.len()    // can read, cannot modify
}

// Mutable reference — can modify
fn change(s: &mut String) {
    s.push_str(", world");
}

let mut s1 = String::from("hello");
let len = calculate_length(&s1);   // s1 still owns the string
change(&mut s1);                   // s1 temporarily lends write access
```

**Solana connection:** Every Anchor instruction receives accounts as references — `&ctx.accounts`. The runtime lends account data to your function. You borrow it, use it, return it.

---

## Traits

A trait defines shared behavior that multiple types can implement — similar to an interface.

```rust
trait Summary {
    fn summarize(&self) -> String;
}

struct Article {
    headline: String,
    content: String,
}

impl Summary for Article {
    fn summarize(&self) -> String {
        format!("{}", &self.content[..50])
    }
}
```

**Solana connection:** Anchor's `Account<'info, T>` requires `T` to implement the `Account` trait. `Serialize` and `Deserialize` traits are how account data gets written to and read from the blockchain.

---

## Lifetimes

Lifetimes prevent dangling references by specifying how long a reference must remain valid.

```rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}
```

The `'a` annotation says: the returned reference will be valid as long as both `x` and `y` are valid. The compiler enforces this.

**Solana connection:** `Account<'info, T>` uses a lifetime `'info`. You will read this on every Anchor instruction handler. You rarely write lifetime annotations — but you need to recognize them.

---

## Error Handling: Result and Option

**`Result<T, E>`** — for operations that can succeed or fail:

```rust
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("division by zero"))
    } else {
        Ok(a / b)
    }
}
```

**`Option<T>`** — for values that may or may not exist:

```rust
fn find_char(c: char, s: &str) -> Option<usize> {
    for (i, ch) in s.chars().enumerate() {
        if ch == c { return Some(i); }
    }
    None
}
```

**Solana connection:** Every Anchor instruction returns `Result<()>`. Custom error enums are wrapped in `Err(...)`. The `?` operator propagates errors up the call stack.

---

## Project Structure

| Term | What it is |
|---|---|
| Package | A directory with `Cargo.toml` — contains one or more crates |
| Crate | The compilation unit — either a binary (`main.rs`) or library (`lib.rs`) |
| Module | Organizes code within a crate using `mod` |

```bash
cargo new my-project        # creates binary crate
cargo new my-library --lib  # creates library crate
cargo run                   # compile and run
```

Every Anchor program is a library crate. `lib.rs` is the entry point. Modules organize instructions, errors, and state into separate files.
