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

# Session 2 — Exercise (Beginner Version)

## Goal

Build a small Rust program that:

- stores account balances
- loops through accounts
- prints account information
- warns if an account has zero balance

You are practising:

- functions
- variables
- constants
- vectors (`Vec`)
- loops
- `if` statements

---

# Step 1 — Open the Rust File

Open this file:

```text
src/main.rs
```

Delete everything currently inside it.

Paste this:

```rust
fn main() {

}
```

Save the file.

## What is happening

- `main` is where every Rust program starts
- right now the program does nothing
- we are creating a clean starting point

---

# Step 2 — Create a Function

Above `fn main()`, paste this:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}
```

Your full file should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {

}
```

## What is happening

### `fn`

Means:

```text
Create a function
```

A function is reusable logic.

---

### `print_account`

The function name.

Later we will use it like this:

```rust
print_account("alice", 5000);
```

---

### `name: &str`

Means:

```text
This function expects text
```

Example:

```rust
"alice"
```

---

### `balance: u64`

Means:

```text
This function expects a positive whole number
```

Example:

```rust
5000
```

`u64` means:

- `u` = unsigned (cannot be negative)
- `64` = large integer type

Good for balances and lamports.

---

### `println!`

Prints text to the terminal.

---

### `{}`

Placeholders.

Rust replaces them with values.

This:

```rust
println!("Account: {} | Balance: {} lamports", name, balance);
```

becomes:

```text
Account: alice | Balance: 5000 lamports
```

---

# Step 3 — Add a Constant

Inside `main`, add:

```rust
const LAMPORTS_PER_SOL: u64 = 1_000_000_000;
```

Your file should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {
    const LAMPORTS_PER_SOL: u64 = 1_000_000_000;
}
```

## What is happening

### `const`

Means:

```text
This value never changes
```

---

### `LAMPORTS_PER_SOL`

The constant name.

Rust constants usually use ALL CAPS.

---

### `1_000_000_000`

Rust allows `_` to make large numbers easier to read.

This:

```rust
1_000_000_000
```

is the same as:

```rust
1000000000
```

On Solana:

```text
1 SOL = 1,000,000,000 lamports
```

---

# Step 4 — Create a Vec of Accounts

Inside `main`, BELOW the constant, add:

```rust
let accounts = vec![
    ("alice", 5000_u64),
    ("bob", 2500_u64),
    ("carol", 0_u64),
];
```

Your file should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {
    const LAMPORTS_PER_SOL: u64 = 1_000_000_000;

    let accounts = vec![
        ("alice", 5000_u64),
        ("bob", 2500_u64),
        ("carol", 0_u64),
    ];
}
```

## What is happening

### `let`

Means:

```text
Create a variable
```

---

### `vec![ ]`

Creates a vector (`Vec`).

A vector is a list.

---

### Each item

```rust
("alice", 5000_u64)
```

is a tuple.

A tuple groups values together.

Each account contains:

- a name
- a balance

---

### `_u64`

Means:

```text
Treat this number as a u64 type
```

---

# Step 5 — Loop Through the Accounts

Below the accounts list, add:

```rust
for (name, balance) in accounts {
    print_account(name, balance);
}
```

Your full file should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {
    const LAMPORTS_PER_SOL: u64 = 1_000_000_000;

    let accounts = vec![
        ("alice", 5000_u64),
        ("bob", 2500_u64),
        ("carol", 0_u64),
    ];

    for (name, balance) in accounts {
        print_account(name, balance);
    }
}
```

## What is happening

### `for`

Means:

```text
Repeat something
```

Rust goes through the list one item at a time.

---

### `(name, balance)`

Rust unpacks each tuple.

Example:

```rust
("alice", 5000)
```

becomes:

```text
name = "alice"
balance = 5000
```

---

### `print_account(name, balance)`

Calls the function.

So Rust runs:

```rust
print_account("alice", 5000);
```

then:

```rust
print_account("bob", 2500);
```

then:

```rust
print_account("carol", 0);
```

---

# Step 6 — Run the Program

In terminal:

```bash
cargo run
```

Expected output:

```text
Account: alice | Balance: 5000 lamports
Account: bob | Balance: 2500 lamports
Account: carol | Balance: 0 lamports
```

---

# Step 7 — Add an `if` Statement

Inside the loop, BELOW:

```rust
print_account(name, balance);
```

add:

```rust
if balance == 0 {
    println!("  ⚠ Zero balance");
}
```

Your loop should now look like:

```rust
for (name, balance) in accounts {
    print_account(name, balance);

    if balance == 0 {
        println!("  ⚠ Zero balance");
    }
}
```

## What is happening

### `if`

Checks a condition.

---

### `==`

Means:

```text
Compare values
```

NOT assignment.

---

### `if balance == 0`

Means:

```text
If the balance is zero
```

then print:

```text
⚠ Zero balance
```

---

# Final Output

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
