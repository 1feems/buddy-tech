# Exercise — Session 8: Traits and Abstractions

> **What you are practicing:** Defining a trait and implementing it on two different structs — so one function can work for both types
> **Estimated time:** 25 minutes
> **Where to code:** Rust Playground — play.rust-lang.org

---

## What You Are Building

You are going to write a program that uses a trait called `Account` to describe shared behavior across two different types: a `SolAccount` (holds SOL) and a `UsdcAccount` (holds USDC). By the end, you will be able to call the same function on both types — and store them together in one list.

---

## Before You Start

- [ ] Read the lesson page for this session
- [ ] Read the study guide for this session
- [ ] Open the Rust Playground: **play.rust-lang.org**

---

## Starter Code

Paste this into the playground and hit **Run** to make sure it works before you start:

```rust
fn main() {
    // your code goes here
}
```

You should see no errors. Now follow the steps below.

---

## Steps

### Step 1: Define the Account trait

A trait is a contract. It says: "any type that wants to be called an Account must have these two functions." You are not writing how the functions work yet — just what functions must exist.

Replace everything in the playground with this:

```rust
pub trait Account {
    fn address(&self) -> &str;
    fn balance(&self) -> u64;
}

fn main() {
    println!("Trait defined.");
}
```

**What this means:**
- `pub trait Account` — creates a new trait called Account. `pub` means it can be used outside this file.
- `fn address(&self) -> &str;` — a function signature with no body. Any type that implements Account must have this. It returns a reference to a piece of text.
- `fn balance(&self) -> u64;` — same — any Account must have a balance function. `u64` is a whole number, which is how Solana tracks balances internally.
- The semicolons (`;`) at the end mean no body — this is just the contract. No implementation yet.

**Why this step exists:**
Without the trait, you would need to write a separate function for every type that holds a balance. The trait lets you write one function that works for all of them.

Hit **Run**. You should see: `Trait defined.`

---

### Step 2: Create SolAccount and implement the trait

Now you will create the first type — `SolAccount` — and make it follow the `Account` contract.

Replace everything with this:

```rust
pub trait Account {
    fn address(&self) -> &str;
    fn balance(&self) -> u64;
}

struct SolAccount {
    address: String,
    balance: u64,
}

impl Account for SolAccount {
    fn address(&self) -> &str {
        &self.address
    }
    fn balance(&self) -> u64 {
        self.balance
    }
}

fn main() {
    let sol = SolAccount {
        address: String::from("Gxyz...1234"),
        balance: 500,
    };

    println!("Address: {}", sol.address());
    println!("Balance: {} lamports", sol.balance());
}
```

**What this means:**
- `struct SolAccount` — a data container with two fields: `address` (a String) and `balance` (a u64 number).
- `impl Account for SolAccount` — SolAccount is signing the contract. It says: "I agree to have `address` and `balance` functions."
- `fn address(&self) -> &str { &self.address }` — SolAccount's version of `address`. It returns a reference to its own `address` field. The `&` means "give a reference to this" — not the value itself.
- `sol.address()` — calls SolAccount's version of the `address` function.

**Why this step exists:**
SolAccount is fulfilling the contract. Rust will refuse to compile if you leave out either function — the contract must be fully signed.

Hit **Run**. You should see:
```
Address: Gxyz...1234
Balance: 500 lamports
```

---

### Step 3: Create UsdcAccount and implement the trait

Now you will create the second type. UsdcAccount has the same contract to follow but is a different type.

Replace everything with this:

```rust
pub trait Account {
    fn address(&self) -> &str;
    fn balance(&self) -> u64;
}

struct SolAccount {
    address: String,
    balance: u64,
}

impl Account for SolAccount {
    fn address(&self) -> &str { &self.address }
    fn balance(&self) -> u64 { self.balance }
}

struct UsdcAccount {
    address: String,
    balance: u64,
}

impl Account for UsdcAccount {
    fn address(&self) -> &str { &self.address }
    fn balance(&self) -> u64 { self.balance }
}

fn main() {
    let sol = SolAccount {
        address: String::from("Gxyz...1234"),
        balance: 500,
    };

    let usdc = UsdcAccount {
        address: String::from("Axyz...5678"),
        balance: 100,
    };

    println!("SOL address: {}", sol.address());
    println!("USDC address: {}", usdc.address());
}
```

**What this means:**
- `struct UsdcAccount` — a second type with the same field names. SolAccount and UsdcAccount are not the same type even though they look similar — Rust treats them as completely separate.
- `impl Account for UsdcAccount` — UsdcAccount signs the same contract. Both types now follow the Account contract.

**Why this step exists:**
You now have two types that both implement the same trait. The next step is to write one function that works for both — without writing two separate functions.

Hit **Run**. You should see:
```
SOL address: Gxyz...1234
USDC address: Axyz...5678
```

---

### Step 4: Write a function using static dispatch

Instead of writing a separate function for SolAccount and a separate function for UsdcAccount, you can write one function that works for any type that implements `Account`.

Replace everything with this:

```rust
pub trait Account {
    fn address(&self) -> &str;
    fn balance(&self) -> u64;
}

struct SolAccount {
    address: String,
    balance: u64,
}

impl Account for SolAccount {
    fn address(&self) -> &str { &self.address }
    fn balance(&self) -> u64 { self.balance }
}

struct UsdcAccount {
    address: String,
    balance: u64,
}

impl Account for UsdcAccount {
    fn address(&self) -> &str { &self.address }
    fn balance(&self) -> u64 { self.balance }
}

fn print_account(account: &impl Account) {
    println!("Address: {}", account.address());
    println!("Balance: {}", account.balance());
}

fn main() {
    let sol = SolAccount {
        address: String::from("Gxyz...1234"),
        balance: 500,
    };

    let usdc = UsdcAccount {
        address: String::from("Axyz...5678"),
        balance: 100,
    };

    print_account(&sol);
    print_account(&usdc);
}
```

**What this means:**
- `fn print_account(account: &impl Account)` — this function takes any type that implements Account. The `&` means you are borrowing it, not taking ownership.
- `impl Account` — Rust reads this as: "whatever type is passed in, it must implement Account." Rust figures out the exact type at compile time — before the program runs. This is called static dispatch.
- `print_account(&sol)` — passes SolAccount. Rust uses SolAccount's version of `address` and `balance`.
- `print_account(&usdc)` — passes UsdcAccount. Rust uses UsdcAccount's version.

**Why this step exists:**
Without the trait, you would need to write `print_sol_account` and `print_usdc_account` as two separate functions. One function now handles both.

Hit **Run**. You should see:
```
Address: Gxyz...1234
Balance: 500
Address: Axyz...5678
Balance: 100
```

---

### Step 5: Store both types in one list using dynamic dispatch

Rust vectors can only hold one type. But with `Vec<Box<dyn Account>>`, you can store both SolAccount and UsdcAccount in the same list.

Replace everything with this:

```rust
pub trait Account {
    fn address(&self) -> &str;
    fn balance(&self) -> u64;
}

struct SolAccount {
    address: String,
    balance: u64,
}

impl Account for SolAccount {
    fn address(&self) -> &str { &self.address }
    fn balance(&self) -> u64 { self.balance }
}

struct UsdcAccount {
    address: String,
    balance: u64,
}

impl Account for UsdcAccount {
    fn address(&self) -> &str { &self.address }
    fn balance(&self) -> u64 { self.balance }
}

fn print_account(account: &impl Account) {
    println!("Address: {}", account.address());
    println!("Balance: {}", account.balance());
}

fn main() {
    let sol = SolAccount {
        address: String::from("Gxyz...1234"),
        balance: 500,
    };

    let usdc = UsdcAccount {
        address: String::from("Axyz...5678"),
        balance: 100,
    };

    print_account(&sol);
    print_account(&usdc);

    let accounts: Vec<Box<dyn Account>> = vec![
        Box::new(SolAccount { address: String::from("Gxyz...1234"), balance: 500 }),
        Box::new(UsdcAccount { address: String::from("Axyz...5678"), balance: 100 }),
    ];

    println!("--- All accounts ---");
    for account in &accounts {
        println!("{} | {}", account.address(), account.balance());
    }
}
```

**What this means:**
- `Vec<Box<dyn Account>>` — a vector that holds boxed trait objects. `Box` puts the value in the heap — memory that can hold things of unknown or different sizes. `dyn Account` means "any type that implements Account, figured out at runtime."
- `Box::new(SolAccount { ... })` — creates a SolAccount and stores it in the heap. The Box is the pointer to it.
- `for account in &accounts` — loops through each item in the vector.
- `account.address()` — Rust looks up the right function at runtime using a V-table (a lookup table in the heap that stores the function pointers for each type).

**Why this step exists:**
Without `Box<dyn Account>`, you cannot put SolAccount and UsdcAccount in the same vector. Rust does not allow vectors to hold mixed types — but boxed trait objects solve this by giving each item the same outer type (`Box<dyn Account>`) while the actual type lives inside the Box.

Hit **Run**.

---

## What You Should See

If your code is correct, the output panel will show:

```text
Address: Gxyz...1234
Balance: 500
Address: Axyz...5678
Balance: 100
--- All accounts ---
Gxyz...1234 | 500
Axyz...5678 | 100
```

If you see something different, check the Common Mistakes section below.

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Forgetting `&self` in a trait function | Error: function in trait does not match the expected signature | Add `&self` as the first parameter in the trait definition |
| Writing `dyn Account` without `Box` | Error: doesn't have a size known at compile-time | Wrap it: `Box<dyn Account>` |
| Storing SolAccount and UsdcAccount directly in a Vec | Error: mismatched types | Use `Vec<Box<dyn Account>>` and wrap each value with `Box::new()` |
| Missing a function from the trait implementation | Error: not all trait items implemented | Check the trait definition — every function listed must be implemented |

---

## Stretch Challenge

Add a third account type called `NftAccount` with an extra field: `collection: String`. Implement `Account` for it — make `address()` return the NFT's address and `balance()` return `1` (an NFT is always a single token). Add it to the vector and confirm it prints correctly alongside the other two.

---

## Solana Connection

Every account on Solana has an address and a data structure behind it. When Anchor processes instructions, it uses trait-like patterns to define what every account type must be able to do — the same idea you practiced here. The pattern from Step 5 (storing different account types in one list and calling the same function on each) is exactly how Solana programs loop over a set of accounts and apply the same check or action to all of them.
