# Exercise — Lesson 2: Functions

> **What you are practicing:** Writing a function with typed parameters and a return value
> **Estimated time:** 20–30 minutes
> **Where to code:** Rust Playground — play.rust-lang.org

---

## What You Are Building

You will write a function that takes two numbers — a wallet balance and a payment amount — and returns the new balance after the payment. You will call that function from `main`, capture what it gives back, and print the result. This is the exact same structure used in every Solana program that updates account state.

---

## Before You Start

- [ ] Read the lesson page for Lesson 2
- [ ] Read the study guide for Lesson 2
- [ ] Open the Rust Playground: **play.rust-lang.org**

---

## Starter Code

Paste this into the playground and hit **Run** to make sure it works before you start:

```rust
fn main() {
    // your code goes here
}
```

You should see no errors and no output. Now follow the steps below.

---

## Steps

### Step 1: Write a function that adds two numbers

Replace everything in the playground with this:

```rust
fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}

fn main() {
    let new_balance = add_lamports(1_000_000, 500_000);
    println!("New balance: {} lamports", new_balance);
}
```

Hit **Run**.

**What this means:**
- `fn add_lamports` — defines a new function named `add_lamports`. `fn` is required Rust syntax.
- `balance: u64` — a parameter named `balance` of type `u64`. The colon separates the name from the type.
- `amount: u64` — a second parameter, also `u64`.
- `-> u64` — this function will give back a `u64` value when called.
- `return balance + amount;` — add the two numbers and send the result back to the caller.
- `add_lamports(1_000_000, 500_000)` — call the function, passing 1,000,000 as `balance` and 500,000 as `amount`.
- `let new_balance = ...` — capture what the function gives back and store it in `new_balance`.

**Why this step exists:**
Functions let you name a calculation and call it from anywhere. Without a function, you would write `balance + amount` in every place you need it. If the calculation changes — for example, you need to add a fee — you fix it in one place instead of many.

---

### Step 2: See what happens when you forget to capture the return value

Replace everything with this:

```rust
fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}

fn main() {
    add_lamports(1_000_000, 500_000);
    println!("Done");
}
```

Hit **Run**.

**What this means:**
- The function still runs, but the `u64` result it gives back is thrown away immediately.
- Rust gives you a warning: `unused return value`. The program compiles, but the result is gone.
- This is not an error — Rust allows it — but in a real program, throwing away a balance calculation is a bug.

**Why this step exists:**
Seeing what happens when you skip `let result = ...` makes it clear that capturing a return value is intentional. A function returning a value is half the work — you have to store it to use it.

Now restore `let new_balance = add_lamports(...)` and continue.

---

### Step 3: Use `format!` to build a message instead of printing directly

Replace everything with this:

```rust
fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}

fn make_message(new_balance: u64) -> String {
    return format!("Payment received. New balance: {} lamports", new_balance);
}

fn main() {
    let new_balance = add_lamports(1_000_000, 500_000);
    let message = make_message(new_balance);
    println!("{}", message);
}
```

Hit **Run**.

**What this means:**
- `-> String` — this function gives back a `String` (owned text).
- `format!("Payment received. New balance: {} lamports", new_balance)` — builds a `String` by combining the template text with the value of `new_balance`.
- The `{}` is a placeholder — Rust replaces it with the value of `new_balance` when the function runs.
- `let message = make_message(new_balance)` — pass the balance into the function and capture the resulting `String`.
- `println!("{}", message)` — now print the `String`.

**Why this step exists:**
`format!` gives you the text as a value — something you can store, return, or pass to another function. `println!` just prints and returns nothing. In Solana programs, error messages are built with `format!` before being returned to the caller.

---

### Step 4: Write a function that checks a minimum balance

Replace everything with this:

```rust
fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}

fn make_message(new_balance: u64) -> String {
    return format!("Payment received. New balance: {} lamports", new_balance);
}

fn is_above_minimum(balance: u64) -> bool {
    let minimum: u64 = 890_880;  // minimum rent-exempt balance on Solana
    return balance >= minimum;
}

fn main() {
    let new_balance = add_lamports(1_000_000, 500_000);
    let message = make_message(new_balance);
    let solvent = is_above_minimum(new_balance);

    println!("{}", message);
    println!("Above minimum balance: {}", solvent);
}
```

Hit **Run**.

**What this means:**
- `-> bool` — this function gives back `true` or `false`.
- `balance >= minimum` — the `>=` operator checks if `balance` is greater than or equal to `minimum`.
- The result is a `bool`, which matches the declared return type.
- `let solvent = is_above_minimum(new_balance)` — call the function and store the `bool` result.

**Why this step exists:**
Solana accounts need a minimum balance to exist — this is called "rent exemption." Any program that moves SOL needs to check this. Writing it as a function means every instruction can call `is_above_minimum` instead of repeating the check.

---

## How Rust Read Your Code

Rust runs top to bottom in `main()`. Here is what happened in Step 4:

| Line | What Rust did | Value held |
|---|---|---|
| `add_lamports(1_000_000, 500_000)` | Called the function, added the numbers | Returns `1_500_000` |
| `let new_balance = ...` | Stored the result | `new_balance = 1_500_000` |
| `make_message(new_balance)` | Called the function with `1_500_000` | Returns `"Payment received. New balance: 1500000 lamports"` |
| `let message = ...` | Stored the String | `message = "Payment received..."` |
| `is_above_minimum(new_balance)` | Called with `1_500_000`, compared to `890_880` | Returns `true` |
| `let solvent = ...` | Stored the bool | `solvent = true` |
| First `println!` | Printed `message` | Output: `Payment received. New balance: 1500000 lamports` |
| Second `println!` | Printed `solvent` | Output: `Above minimum balance: true` |

---

## Reading a `println!` Line

When you see:

```rust
println!("New balance: {} lamports", new_balance);
```

Here is what each part does:

| Part | What it is | Can you change it? |
|---|---|---|
| `println!` | The print command — required Rust syntax | No |
| `"New balance: {} lamports"` | Your custom text — you wrote this | Yes — change the words inside the quotes |
| `{}` | A placeholder — Rust swaps this for the variable value | No — keep the curly braces |
| `,` | Separates the template from the value | No |
| `new_balance` | The variable whose value fills the `{}` | Yes — use any variable name here |

---

## What You Should See

If your code is correct after Step 4, the output panel will show:

```text
Payment received. New balance: 1500000 lamports
Above minimum balance: true
```

If you see something different, check the Common Mistakes section below.

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Forgetting `-> u64` in the function signature | Compiler error: mismatched types — function returns `()` not `u64` | Add `-> u64` after the parameter list |
| Using `println!` inside a function that should return a `String` | `println!` returns `()` — type mismatch error | Use `format!` when the function needs to return text |
| Missing the `;` after `return balance + amount` | Syntax error | Add `;` at the end of every `return` statement |
| Calling the function without `let` when you need the result | Result is silently discarded — wrong output | Always `let result = function_name(args)` when you need the return value |
| Writing `balance + amount` without `return` | The function compiles but returns nothing | Add `return` or write the expression without a semicolon as the last line |
| Passing wrong types | Compiler error: expected `u64` found `i32` or similar | Match argument types to parameter types |

---

## Stretch Challenge

This is optional. Try it when you feel confident with the steps above.

Write a function called `compute_fee` that takes `amount: u64` and a `fee_percent: u64` (representing percent, so 2 means 2%) and returns the fee amount as `u64`. Call it from `main`, print both the fee and the remaining balance after the fee is deducted.

---

## Solana Connection

In Anchor, every instruction handler is a function. When a client sends a transaction to your program, Solana routes it to the matching function — for example, `pub fn transfer(ctx: Context<Transfer>, amount: u64) -> Result<()>`. The `amount` is a typed parameter exactly like the ones you practiced here. The types ensure the client cannot accidentally send a negative amount or pass text where a number is expected.
