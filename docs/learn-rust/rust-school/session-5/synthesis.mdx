---
title: "Session 5 — Synthesis"
description: "What was covered in Session 5 — read this instead of rewatching the recording."
---

# Session 5 — Synthesis

**Recording:** [Google Drive](https://drive.google.com/file/d/1bFHNJng7zua8O0iFktyGBZ3cyiksqFKG/view?usp=sharing)

---

## Overview

What was covered in this session — quick version. Read this instead of watching the recording.

- A struct is a blueprint — it defines what fields a piece of data has and what type each field is. Creating an instance fills in the blanks
- Access fields with dot notation. To change any field, the entire instance must be declared `mut` — you cannot make individual fields mutable
- Field init shorthand lets you skip `field: field` repetition when a parameter name matches the field name. Struct update syntax (`..other`) copies remaining fields from an existing instance
- `impl` blocks attach methods to a struct. `&self` = read-only, `&mut self` = modify, `self` = take ownership
- Associated functions (no `self`) are called with `::` and are typically used as constructors — like `Wallet::new()`
- `#[derive(Debug)]` and `{:?}` let you print a whole struct for debugging
- Every Solana account is a Rust struct — this session is the direct bridge from Rust to Solana

**Homework:** Create a struct with at least three fields. Add `impl` with `&self` and `&mut self` methods. Add an associated function constructor. Extend the wallet example with a `withdraw` method.

---

## Summary

The session opened with the instructor asking: how does a real program model something — a user, a wallet, a transaction? Primitive types like `u64` and `String` describe individual values, but real things have multiple properties at once. Structs solve this. A struct is a blueprint that groups related fields under one name. You define the field names and their types once, then create instances that fill in the actual data. The instructor's framing: "A struct is a blueprint. An instance is the actual data." The `#[derive(Debug)]` attribute and `{:?}` format specifier let you print an entire struct at once — useful for debugging without having to write out every field manually.

The session then covered two syntax conveniences. Field init shorthand lets you skip writing `username: username` when a variable name already matches the field name — you just write `username`. Struct update syntax (`..other`) lets you create a new instance by specifying only the fields you want to change and copying the rest from an existing instance. The instructor flagged an important gotcha: update syntax moves heap-allocated fields like `String`. After `let user2 = User { email: ..., ..user1 }`, `user1.username` is gone because it was moved into `user2`. Fields with `Copy` types like `u64` and `bool` are unaffected — those are stack-copied, not moved.

The second half of the session was `impl` blocks — how you attach behavior to a struct. Methods that take `&self` can read the data but not change it. Methods that take `&mut self` can modify it, but the variable must be declared `mut`. Methods that take `self` (no reference) consume the struct — ownership transfers and the original is gone after the call. The instructor built a `Wallet` struct live in class, adding a `deposit` method that incremented the balance. Associated functions — those with no `self` parameter — are called with `::` rather than `.` and typically serve as constructors. `Wallet::new()` is the idiomatic pattern.

The session closed by connecting structs directly to Solana. Every Solana account is a Rust struct. The fields you define are the bytes stored on-chain. The `impl` block holds the logic. The `&mut self` methods mirror the writable account pattern in Anchor instructions. The instructor showed the Anchor account macro to make it concrete: `#[account] pub struct PaymentAccount { pub owner: Pubkey, pub balance: u64, pub is_active: bool }` — that is exactly a Rust struct. Session 5 is the foundation for everything in Phase 2.

---

## The big idea

Real programs model things — users, wallets, transactions, accounts. Structs let you group related data under one name, and `impl` blocks let you attach the behaviour that belongs to that data in the same place. This is how Rust replaces object-oriented classes: instead of inheriting from a base class, you define your data with a struct and your behaviour with `impl`. And in Solana, the struct is literally the account — the fields you define are the bytes stored on-chain.

---

## Key concepts covered

### Defining and using a struct

```rust
#[derive(Debug)]
struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}

let mut user1 = User {
    active: true,
    username: String::from("alice"),
    email: String::from("alice@example.com"),
    sign_in_count: 1,
};

user1.email = String::from("new@example.com");  // requires mut on the variable
println!("{}", user1.username);                  // dot notation to read
```

### Field init shorthand and struct update syntax

```rust
// shorthand — skip field: field when names match
fn build_user(email: String, username: String) -> User {
    User { active: true, username, email, sign_in_count: 1 }
}

// update syntax — copy remaining fields from an existing instance
let user2 = User {
    email: String::from("user2@example.com"),
    ..user1   // moves String fields — user1.username is gone after this
};
```

### Methods and `impl` blocks

```rust
impl Rectangle {
    // read-only method
    fn area(&self) -> u32 {
        self.width * self.height
    }

    // modifying method — variable must be mut
    fn double_width(&mut self) {
        self.width *= 2;
    }
}

rect.area();          // method call — dot notation
rect.double_width();  // requires let mut rect
```

### Associated functions — constructors

```rust
impl Rectangle {
    fn square(size: u32) -> Rectangle {
        Rectangle { width: size, height: size }
    }
}

let sq = Rectangle::square(5);  // called with ::, not .
```

### The wallet example from class

```rust
struct Wallet {
    balance: u64,
}

impl Wallet {
    fn deposit(&mut self, amount: u64) {
        self.balance += amount;
    }
}

fn main() {
    let mut wallet = Wallet { balance: 400 };
    wallet.deposit(1000);
    println!("Balance: {}", wallet.balance);  // 1400
}
```

---

## Q&A from students

No questions were recorded in the transcript for this session.

---

## Moments worth remembering

- "A struct is a blueprint. An instance is the actual data." — the instructor's core framing
- You cannot make individual fields mutable — `mut` applies to the whole instance. This is a common source of confusion early on
- Struct update syntax (`..user1`) moves heap fields like `String`. After the update, `user1.username` is gone. Fields that are `Copy` types (`bool`, `u64`) are unaffected — `user1` can still use those
- Use `String` not `&str` for struct fields. `String` means the struct owns its data. `&str` requires lifetime annotations — an advanced topic you do not need yet
- The `dbg!` macro is useful for quick debugging — it prints the file, line number, and value, and returns ownership of the value

---

## Connections

This is the direct bridge to Solana. In Anchor:

```rust
#[account]
pub struct PaymentAccount {
    pub owner: Pubkey,
    pub balance: u64,
    pub is_active: bool,
}
```

That is a Rust struct. The fields are stored on-chain as bytes. The `impl` block holds the logic. The `&mut self` methods mirror the writable account pattern in Solana instructions. Session 5 is the foundation for everything in Phase 2.
