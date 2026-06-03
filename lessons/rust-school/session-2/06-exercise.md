# Session 2 — Exercise (Rust Playground Version)

## Before You Start

**Concept you are practising:** Variables, types, functions, and loops — the building blocks of Rust programs.

**What you need:**

* Open the Rust Playground: [Rust Playground](https://play.rust-lang.org/?version=stable&mode=debug&edition=2024&utm_source=chatgpt.com)
* Keep the lesson notes open if you get stuck

**This exercise should take:** 15–20 minutes

---

# What You're Building

A small account summary program that:

* stores account balances
* loops through accounts
* prints account information
* warns if an account has zero balance

You will practise:

* functions
* variables
* constants
* vectors (`Vec`)
* loops
* `if` statements

---

# Step 1 — Open the Playground

Open the Rust Playground.

You will see some default code already there.

Delete everything inside the editor.

Paste this:

```rust
fn main() {

}
```

Then press:

```text
Run
```

You should see no errors.

---

# What Is Happening

```rust
fn main() {

}
```

* `main` is where every Rust program starts
* right now the program does nothing
* we are creating a clean starting point

---

# Step 2 — Create a Function

Above `fn main()`, paste this:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}
```

Your full program should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {

}
```

Press:

```text
Run
```

You still will not see output yet because the function exists, but nothing is calling it.

---

# What Is Happening

## `fn`

Means:

```text
Create a function
```

A function is reusable logic.

---

## `print_account`

The function name.

Later we will call it like this:

```rust
print_account("alice", 5000);
```

---

## `name: &str`

Means:

```text
This function expects text
```

Example:

```rust
"alice"
```

---

## `balance: u64`

Means:

```text
This function expects a positive whole number
```

Example:

```rust
5000
```

`u64` means:

* `u` = unsigned (cannot be negative)
* `64` = large integer type

Good for balances and token amounts.

---

## `println!`

Prints text to the output panel.

---

## `{}`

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

# Step 3 — Call the Function

Inside `main`, add:

```rust
print_account("alice", 5000);
```

Your program should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {
    print_account("alice", 5000);
}
```

Press:

```text
Run
```

Expected output:

```text
Account: alice | Balance: 5000 lamports
```

---

# What Is Happening

```rust
print_account("alice", 5000);
```

calls the function.

This means:

```text
name = "alice"
balance = 5000
```

inside the function.

Rust then runs:

```rust
println!("Account: {} | Balance: {} lamports", name, balance);
```

---

# Step 4 — Add a Constant

Inside `main`, ABOVE the function call, add:

```rust
const LAMPORTS_PER_SOL: u64 = 1_000_000_000;
```

Your program should now look like:

```rust
fn print_account(name: &str, balance: u64) {
    println!("Account: {} | Balance: {} lamports", name, balance);
}

fn main() {
    const LAMPORTS_PER_SOL: u64 = 1_000_000_000;

    print_account("alice", 5000);
}
```

Press:

```text
Run
```

The output stays the same for now.

---

# What Is Happening

## `const`

Means:

```text
This value never changes
```

---

## `LAMPORTS_PER_SOL`

The constant name.

Rust constants usually use ALL CAPS.

---

## `1_000_000_000`

Rust allows `_` to make large numbers easier to read.

This:

```rust
1_000_000_000
```

is the same as:

```rust
1000000000
```

---

# Step 5 — Create a Vector

Replace:

```rust
print_account("alice", 5000);
```

with:

```rust
let accounts = vec![
    ("alice", 5000_u64),
    ("bob", 2500_u64),
    ("carol", 0_u64),
];
```

Your program should now look like:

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

Press:

```text
Run
```

No output appears yet because we still are not using the accounts.

---

# What Is Happening

## `let`

Means:

```text
Create a variable
```

---

## `vec![ ]`

Creates a vector (`Vec`).

A vector is a list.

---

## Each item

```rust
("alice", 5000_u64)
```

is a tuple.

A tuple groups values together.

Each account contains:

* a name
* a balance

---

## `_u64`

Means:

```text
Treat this number as a u64 type
```

---

# Step 6 — Loop Through the Accounts

Below the vector, add:

```rust
for (name, balance) in accounts {
    print_account(name, balance);
}
```

Your full program should now look like:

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

Press:

```text
Run
```

Expected output:

```text
Account: alice | Balance: 5000 lamports
Account: bob | Balance: 2500 lamports
Account: carol | Balance: 0 lamports
```

---

# What Is Happening

## `for`

Means:

```text
Repeat something
```

Rust goes through the vector one item at a time.

---

## `(name, balance)`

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

## `print_account(name, balance)`

Calls the function repeatedly.

Rust runs:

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

Press:

```text
Run
```

Expected output:

```text
Account: alice | Balance: 5000 lamports
Account: bob | Balance: 2500 lamports
Account: carol | Balance: 0 lamports
  ⚠ Zero balance
```

---

# What Is Happening

## `if`

Checks a condition.

---

## `==`

Means:

```text
Compare values
```

NOT assignment.

---

## `if balance == 0`

Means:

```text
If the balance is zero
```

then print:

```text
⚠ Zero balance
```

---

# Bonus Challenge

Try adding another account:

```rust
("david", 10000_u64)
```

Can you predict the output before pressing Run?

---

# Outcome Check

You are ready to move on when you can explain:

* what a function is
* what a parameter is
* what `u64` means
* how a `for` loop works
* how `if` checks conditions
