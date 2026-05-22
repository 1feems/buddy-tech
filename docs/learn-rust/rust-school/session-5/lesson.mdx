---
title: "Session 5 — Structs, impl Blocks & State Design"
description: "How Rust models real-world data as structured objects and attaches behaviour with impl blocks."
---

# Session 5 — Structs, impl Blocks & State Design

## Lesson Info
- Topic: Custom data types and behaviour
- Type: Data modelling + methods
- Code Level: Intermediate — building programs with structured state

---

# Overview

Learn how Rust models real-world data using structs and organises behaviour with impl blocks. This lesson introduces state design, methods, associated functions, and ownership inside custom types. It is the most directly transferable lesson to Solana — every account on-chain is a Rust struct.

> **Recording:** https://drive.google.com/file/d/1bFHNJng7zua8O0iFktyGBZ3cyiksqFKG/view?usp=sharing

---

# Why This Matters

Real programs are not a collection of loose variables. They model things: a user, a wallet, a transaction, a block. Structs let you group related data under one name, and `impl` blocks let you attach the logic that belongs to that data in the same place.

**Rust relevance:** Structs are how Rust replaces object-oriented classes. Instead of inheriting from a base class, you define your data with a struct and your behaviour with `impl`. The ownership rules you already know apply here — with the added clarity of knowing exactly who owns what.

**Solana relevance:** This is the critical lesson. When you define an account in Anchor:
```rust
#[account]
pub struct PaymentAccount {
    pub owner: Pubkey,
    pub balance: u64,
    pub is_active: bool,
}
```
That is a Rust struct. The fields you define are stored on-chain. The methods you add to `impl PaymentAccount` are the actions your program can perform on that account's data.

---

# Core Concept

A struct is a blueprint. It defines what shape a piece of data has — what fields it contains and what type each field is. It does not create any data on its own.

An instance is the actual data. You create an instance by filling in all the fields. You can create as many instances from the same struct as you need.

An `impl` block attaches methods to a struct. Methods are functions that know about the instance they belong to, through `self`. Instead of writing `fn area(width: u32, height: u32)` as a standalone function, you write `fn area(&self)` inside `impl Rectangle` — and call it as `rect.area()`.

---

# Mental Model

**Struct** — A form with named blanks. The struct definition is the blank form. Creating an instance is filling it in.

**`impl` block** — The instruction manual for that form. It tells you what you can do with a filled-in copy.

**`&self`** — "Let me look at the data." Read-only access to the instance.

**`&mut self`** — "Let me change the data." Write access — requires the instance to be `mut`.

**Associated function** — A factory. It creates instances but doesn't belong to one yet. Called with `::` not `.`.

---

# Key Concepts

## Defining a Struct

Use the `struct` keyword, give it a name, then list each field with its type. The struct definition is a blueprint — it does not create any data.

```rust
struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}
```

## Creating an Instance

Fill in all the fields to create a real value.

```rust
let user1 = User {
    active: true,
    username: String::from("alice"),
    email: String::from("alice@example.com"),
    sign_in_count: 1,
};
```

## Accessing Fields — Dot Notation

Read any field using a dot. Order does not matter. This is more readable than tuple index access.

```rust
println!("{}", user1.active);
println!("{}", user1.email);
```

## Mutable Instances

To change a field, the entire instance must be declared `mut`. Rust does not allow only some fields to be mutable.

```rust
let mut user1 = User { ... };
user1.email = String::from("new@example.com");
```

## Field Init Shorthand

When a parameter name matches a field name, you do not need to repeat yourself.

```rust
fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username,   // same as username: username
        email,      // same as email: email
        sign_in_count: 1,
    }
}
```

## Struct Update Syntax

Create a new instance that reuses most fields from an existing one. List the fields that are different first, then use `..original` for the rest.

```rust
let user2 = User {
    email: String::from("user2@example.com"),
    ..user1
};
```

If any moved fields contain heap data like `String`, `user1` is no longer valid after this. Fields that are `Copy` types (`bool`, `u64`) are unaffected.

## Tuple Structs

A struct with the `struct` keyword and a name, but no field names. Access by index. Useful when the name conveys the meaning and field names would add noise.

```rust
struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

let black = Color(0, 0, 0);
let origin = Point(0, 0, 0);
```

`Color` and `Point` are different types even though both hold three `i32` values.

## Unit-Like Structs

A struct with no fields. Useful when you need a type to implement a trait but the type itself does not need to store data.

```rust
struct AlwaysEqual;
```

## Owned Data in Structs — `String` vs `&str`

Use `String` for struct fields, not `&str`. A `String` field means the struct owns that data. Each instance holds its own copy and the data lives as long as the instance.

Using `&str` would mean the struct borrows data from somewhere else, which requires lifetime annotations — an advanced topic. Use `String` to keep things simple and safe.

## Debug Trait — Printing a Struct

Structs cannot be printed with `{}` by default. Add `#[derive(Debug)]` above the struct and use `{:?}` in `println!`.

```rust
#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

let rect = Rectangle { width: 30, height: 50 };
println!("{:?}", rect);
// Output: Rectangle { width: 30, height: 50 }
```

## Methods with `impl`

Methods are functions defined inside an `impl` block. They are attached to the struct type and called on instances.

`&self` — borrows the instance immutably. Use this for methods that only read data.
`&mut self` — borrows the instance mutably. Use this for methods that change data.
`self` — takes ownership of the instance. Rare — usually used when converting or consuming the value.

```rust
impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn scale(&mut self, factor: u32) {
        self.width *= factor;
        self.height *= factor;
    }
}
```

## Associated Functions

Functions inside `impl` that do not take `self`. They are not methods — they do not operate on an existing instance. Often used as constructors. Called with `::` syntax.

```rust
impl Rectangle {
    fn square(size: u32) -> Rectangle {
        Rectangle { width: size, height: size }
    }
}

let sq = Rectangle::square(5);
```

## Multiple `impl` Blocks

A struct can have more than one `impl` block. All methods belong to the same type. This is valid and sometimes useful for organisation.

---

# Syntax Breakdown

```rust
#[derive(Debug)]
struct Wallet {
    owner: String,
    balance: u64,
}

impl Wallet {
    // Associated function — creates a new Wallet
    fn new(owner: String) -> Wallet {
        Wallet { owner, balance: 0 }
    }

    // Method — reads data, does not change it
    fn show(&self) {
        println!("{} — balance: {}", self.owner, self.balance);
    }

    // Method — changes data, requires &mut self
    fn deposit(&mut self, amount: u64) {
        self.balance += amount;
    }

    fn withdraw(&mut self, amount: u64) -> bool {
        if amount > self.balance {
            println!("Rejected: insufficient funds");
            false
        } else {
            self.balance -= amount;
            true
        }
    }
}

fn main() {
    let mut w = Wallet::new(String::from("Alice"));
    w.deposit(500);
    w.deposit(200);
    w.withdraw(100);
    w.show();
}
```

Key points:
- `#[derive(Debug)]` is an attribute that adds print support
- `fn new(...)` is an associated function — called as `Wallet::new(...)`
- `&self` — read-only borrow of the instance
- `&mut self` — mutable borrow — the variable must also be `let mut`
- `self.balance` — how you access the instance's fields inside a method

---

# Step-by-Step Walkthrough

Tracing `w.deposit(500)`:

```rust
fn deposit(&mut self, amount: u64) {
    self.balance += amount;
}
```

1. `w.deposit(500)` — Rust passes `&mut w` as `self` automatically
2. `self.balance` refers to `w.balance` — which is `0` after `new()`
3. `self.balance += 500` — `w.balance` is now `500`
4. The method returns — `w` is still valid, balance updated in place
5. The next call `w.deposit(200)` adds to `500`, giving `700`
6. `w.withdraw(100)` checks `100 > 700` — false — subtracts, leaving `600`
7. `w.show()` prints `Alice — balance: 600`

---

# Important Rules

- All fields must be filled in when creating an instance — no partial construction
- The entire instance must be `mut` to change any field — not individual fields
- Struct update syntax (`..other`) moves heap data — the original may become invalid
- `&self` methods require the instance to be valid; `&mut self` requires it to be `mut`
- Associated functions use `::` — methods use `.`

---

# Common Mistakes

**Forgetting `mut` on the variable when calling a `&mut self` method:**
```rust
let w = Wallet::new(String::from("Alice"));
w.deposit(100);  // ❌ cannot borrow `w` as mutable — w is not declared mut

let mut w = Wallet::new(String::from("Alice"));
w.deposit(100);  // ✅
```

**Trying to use the original after struct update syntax moves a `String` field:**
```rust
let user2 = User { email: String::from("new@example.com"), ..user1 };
println!("{}", user1.username);  // ❌ value moved — user1.username was moved into user2
```

**Using `&str` in struct fields and hitting lifetime errors:**
```rust
struct User { username: &str }  // ❌ missing lifetime specifier
struct User { username: String }  // ✅
```

**Calling an associated function with dot notation:**
```rust
let sq = rect.square(5);       // ❌ square doesn't take self
let sq = Rectangle::square(5); // ✅
```

**Printing a struct without `#[derive(Debug)]`:**
```rust
println!("{:?}", rect);  // ❌ `Rectangle` doesn't implement `Debug`

#[derive(Debug)]
struct Rectangle { ... }
println!("{:?}", rect);  // ✅
```

---

# Rust + Solana Engineering Relevance

- **Every Solana account is a struct** — when you define `#[account] pub struct PaymentAccount { ... }` in Anchor, you are defining the exact bytes that get stored on-chain. Field order and types determine the account's serialised layout.
- **`impl` blocks on account structs** — you can attach validation and logic methods directly to your account type. `can_withdraw`, `is_active`, `apply_fee` — these live in `impl PaymentAccount`.
- **Associated functions as instruction helpers** — `PaymentAccount::new(owner, initial_balance)` is the pattern used to initialise fresh account state in a Solana instruction handler.
- **Mutation is explicit** — Solana programs must declare which accounts are writable. Rust's `&mut self` mirrors this: you cannot silently modify account state. It must be declared.

---

# Production Engineering Insight

Struct ownership prevents a class of bugs that are common in other languages: two parts of a program holding references to the same mutable data and stepping on each other. In Rust, a struct instance has one owner. If you want two pieces of code to modify it, you pass `&mut` explicitly — and the borrow checker ensures they cannot both do it at the same time.

In a Solana program, this property is critical. Account data is modified in place. If two instructions could mutate the same account data simultaneously, the results would be unpredictable. Rust's ownership model makes this class of bug impossible to write.

---

# Mini Exercise

Build a basic wallet:

```rust
struct Wallet {
    owner: String,
    balance: u64,
}
```

1. Add an associated function `new(owner: String) -> Wallet` that starts with balance `0`
2. Add a `deposit(&mut self, amount: u64)` method
3. Add a `withdraw(&mut self, amount: u64) -> bool` method that rejects if balance is too low
4. Add a `show(&self)` method that prints the owner and balance
5. In `main`, create a wallet, deposit twice, withdraw once, and print the result

---

# Solana Reflection

In an Anchor program, the `#[account]` macro serialises your struct fields into raw bytes stored on-chain. If you change the order of fields in your struct after deploying, what happens to existing accounts? Why does the order of fields in a Rust struct matter more in Solana than in a typical Rust application?

---

# Key Takeaways

- A struct is a blueprint — it defines the shape of data but does not create any
- Create instances by filling in all fields; access fields with dot notation
- The entire instance must be `mut` to change any of its fields
- `impl` blocks attach methods and associated functions to a struct type
- `&self` reads the instance; `&mut self` modifies it; associated functions create instances
- Use `String` not `&str` for struct fields — it keeps ownership simple
- `#[derive(Debug)]` enables printing a struct with `{:?}`
- Every Solana account is a struct — this lesson is the bridge between Rust and Solana

---

# Vocabulary

| Term | Meaning |
|---|---|
| Struct | A custom data type that groups named fields together |
| Instance | A concrete value created from a struct definition |
| `impl` block | A block that attaches methods and functions to a struct |
| Method | A function inside `impl` that operates on an instance via `self` |
| `&self` | Immutable borrow of the instance — read-only method |
| `&mut self` | Mutable borrow of the instance — method can change data |
| Associated function | A function in `impl` that does not take `self` — often a constructor |
| Field init shorthand | Omitting `field: field` when the variable name matches the field name |
| Struct update syntax | Using `..other` to copy remaining fields from an existing instance |
| Tuple struct | A struct with positional fields accessed by index (`.0`, `.1`) |
| `#[derive(Debug)]` | Attribute that auto-generates a debug print implementation |

---

# Connection to Future Lessons

- **Session 6 — Enums + Match** — enums extend structs. A struct field can hold an enum. An enum variant can hold a struct. Together they model any data shape.
- **Session 7 — Ownership deep dive** — struct ownership and borrowing rules become the focus. How to pass structs between functions without giving up ownership.
- **Phase 2 — Solana + Anchor** — every account you define, every instruction you write, every piece of on-chain state you manage is built on what this session taught.
