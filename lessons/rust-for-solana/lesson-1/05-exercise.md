# Exercise — Lesson 1: Rust Variables Exercise

> **What you are practicing:** Creating variables, changing them with `mut`, and understanding why types matter
> **Estimated time:** 20 minutes
> **Where to code:** Rust Playground — play.rust-lang.org

---

## What You Are Building

You are going to write a small Rust program that stores a wallet balance and tries to update it. Along the way you will see a real Rust error — on purpose — so you know what it looks like and how to fix it.

A variable is a named container that stores a value in a program.

---

## Before You Start

- [ ] Watched the Lesson 1 video
- [ ] Read the study guide for Lesson 1
- [ ] Open the Rust Playground: **play.rust-lang.org**

---

## Starter Code

Paste this into the playground and hit **Run**:

```rust
fn main() {
    let balance = 100;
    println!("My balance is: {}", balance);
}
```

You should see:

```text
My balance is: 100
```

Good. Now the real exercise starts.

---

## Reading This `println!` Line

Before going further, here is what each part of that print line does:

| Part | What it is | Can you change it? |
|---|---|---|
| `println!` | The print command — required Rust syntax | No |
| `"My balance is: {}"` | Your custom text — you wrote this | Yes — change the words inside the quotes |
| `{}` | A placeholder — curly braces or braces Used to define blocks of code | No — keep the curly braces |
| `,` | Separates the template from the value | No |
| `balance` | The variable whose value fills the `{}` | Yes — use any variable name here |
| ! | exclamation mark In Rust, this means it is a macro, not a normal function| No |


---

### Exercise 1: Veriables

### Step 1: Try to change a variable without permission

Replace everything in the playground with this:

```rust
fn main() {
    let balance = 100;
    balance = 200;
    println!("My balance is: {}", balance);
}
```

**What this means:**
- `let balance = 100` — creates a variable called `balance` with a starting value of 100
- `balance = 200` — tries to change it to 200 on the next line

**Why this step exists:**
Rust locks every variable the moment you create it. You cannot change it unless you explicitly say it is allowed to change. This step shows you what that error looks like so you know how to read it.

Hit **Run** and read the error Rust gives you.

---

### Step 2: Fix it with `mut`

Replace everything in the playground with this:

```rust
fn main() {
    let mut balance = 100;
    balance = 200;
    println!("My balance is: {}", balance);
}
```

**What this means:**
- `mut` — short for mutable. Placed after `let`, it tells Rust this variable is allowed to change.
- `balance` is still created with a starting value of 100. It is updated to 200 on the next line.

**Why this step exists:**
Without `mut`, Rust assumes you never want the value to change. This prevents accidental changes in large programs. `mut` is how you say "this one is allowed to change — on purpose."

Hit **Run**.

---

## How Rust Read Your Code

Rust runs your code top to bottom, one line at a time. Here is what happened in Step 2:

| Line | What Rust did | Value of `balance` |
|---|---|---|
| `let mut balance = 100;` | Created the variable. Starting value: 100 | 100 |
| `balance = 200;` | Updated the value | 200 |
| `println!(...)` | Printed the current value | 200 |

The starting value of 100 was not a mistake — it is where `balance` began before it was updated.

---

### Step 3: Add a second variable

Replace everything in the playground with this:

```rust
fn main() {
    let mut balance = 100;
    balance = 200;
    let fee = 5;
    println!("Balance: {}", balance);
    println!("Fee: {}", fee);
}
```

**What this means:**
- `fee` is just a label — a name you chose. You could call it anything.
- `5` is the value stored inside it.
- `fee` does not need `mut` because it never changes.

**Why this step exists:**
Programs store many values at once. Each variable is an independently named container. `fee` and `balance` are separate — changing one does not affect the other.

Hit **Run**.

---

### Exercise 2  on Numeric Types: See why decimal types matter

Before introducing a new type, try this first. Replace everything with this:

```rust
fn main() {
    let a = 5;
    let b = 2;
    println!("5 divided by 2 is: {}", a / b);
}
```

Hit **Run**. You will see `2`, not `2.5`.

**Why this matters:**
When both numbers are whole numbers (integers), Rust drops the decimal. `5 / 2` gives you `2`, not `2.5`. The `.5` disappears completely.

Now replace everything with this to fix it:

```rust
fn main() {
    let a = 5.0;
    let b = 2.0;
    println!("5 divided by 2 is: {}", a / b);
}
```

Hit **Run**. Now you see `2.5`.

**What this means:**
- `5.0` and `2.0` — adding `.0` tells Rust these are decimal numbers (`f64`), not whole numbers
- `f64` — a number type that can hold decimals. "f" stands for floating point, "64" is how much memory it uses. All you need to know: use `f64` when you need decimals.

**Why this step exists:**
Decimal types exist because whole numbers cannot represent fractions. If you are calculating fees, prices, or percentages, losing the decimal would give you wrong answers.

---

### Step 5: Convert a whole number into a decimal

Replace everything with this:

```rust
fn main() {
    let mut balance = 100;
    balance = 200;
    let fee = 5;
    let balance_as_decimal = balance as f64;
    println!("Balance: {}", balance);
    println!("Fee: {}", fee);
    println!("Balance as decimal: {}", balance_as_decimal);
}
```

**What this means:**
- `balance as f64` — converts `balance` from a whole number into a decimal number. Read it as: "take balance and treat it as f64."
- `as` — the conversion keyword. It sits between the value and the target type.

**Why this step exists:**
Sometimes you have a whole number but need to do decimal math with it. `as f64` converts it without changing the variable itself.

Hit **Run**.

---

## What You Should See

```text
Balance: 200
Fee: 5
Balance as decimal: 200
```

`balance_as_decimal` shows `200` and not `200.0` because `println!` hides the decimal when there is nothing after it. The type is still `f64` — it can hold decimals, it just has none right now.

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Forgetting `mut` when changing a variable | Error: `cannot assign twice to immutable variable` | Add `mut` after `let` on that variable |
| Missing semicolon `;` at end of a line | Error about unexpected tokens | Add `;` at the end of that line |
| Using whole numbers when you need decimals | Division drops the decimal silently | Write `5.0` not `5` when decimals matter |

---

## Stretch Challenge

Add a variable called `balance_after_fee` that subtracts `fee` from `balance` and prints the result.

The output should include:

```text
Balance after fee: 195
```

---

## Solana Connection

Every Solana program tracks lamport balances — the smallest unit of SOL. Rust's mutability rules mean a balance can only change when you explicitly mark it `mut`, which prevents accidental overwrites in on-chain code. Decimal types matter too: fee calculations in Solana use precise arithmetic to avoid rounding errors.
