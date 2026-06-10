# Practice — Variables

Work through each exercise in the [Rust Playground](https://play.rust-lang.org).  
Paste the starter code, fix it, then move on.  
Check your answer only after you've tried.

---

## Concepts covered

| Concept | What it means |
|---|---|
| `let x = 5` | Declare a variable and give it a value |
| `let mut x = 5` | Declare a variable you can change later |
| `i32` | A whole number (can be positive or negative) |
| `u64` | A whole number that's always positive — used for lamports |
| Scope | A variable only exists inside the `{ }` block where it was declared |
| Shadowing | Declaring a new variable with the same name — the new one takes over |
| Destructuring | Unpacking a tuple into separate variables in one line |

---

## Track A — Generic Rust

### Exercise 1 — Initialize a variable

Fix this so it compiles:

```rust
fn main() {
    let x: i32;

    assert_eq!(x, 5);
    println!("Success!");
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let x: i32 = 5;

    assert_eq!(x, 5);
    println!("Success!");
}
```
</details>

---

### Exercise 2 — Make a variable mutable

Fill in the blank so the code compiles and prints `x = 3`:

```rust
fn main() {
    let ___ x: i32 = 1;
    x += 2;
    println!("x = {}", x);
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let mut x: i32 = 1;
    x += 2;
    println!("x = {}", x);
}
```
</details>

---

### Exercise 3 — Fix a scope error

This won't compile. Fix it with the least amount of changes:

```rust
fn main() {
    let x: i32 = 10;

    {
        let y: i32 = 5;
        println!("x = {}, y = {}", x, y);
    }

    println!("x = {}, y = {}", x, y);
}
```

> **Hint:** `y` was declared inside `{ }`. It only exists there. Move it to where both `println!` calls can see it.

<details>
<summary>Answer</summary>

```rust
fn main() {
    let x: i32 = 10;
    let y: i32 = 5;

    {
        println!("x = {}, y = {}", x, y);
    }

    println!("x = {}, y = {}", x, y);
}
```
</details>

---

### Exercise 4 — Function scope

This won't compile. Fix it so `define_x()` runs and prints `"hello, world!"`:

```rust
fn define_x() {
    let x: &str = "hello, world!";
    println!("{}", x);
}

fn main() {
    // x is defined in define_x, not here
}
```

> **Hint:** A function doesn't run unless you call it. Add one line to `main`.

<details>
<summary>Answer</summary>

```rust
fn define_x() {
    let x: &str = "hello, world!";
    println!("{}", x);
}

fn main() {
    define_x();
}
```
</details>

---

### Exercise 5 — Shadowing

Modify only the two `assert_eq!` blanks so the program compiles and passes:

```rust
fn main() {
    let x: i32 = 5;

    {
        let x = 12;
        assert_eq!(x, ___);
    }

    assert_eq!(x, ___);
    println!("Success!");
}
```

> **Hint:** Inside `{ }`, `x` is 12. Outside it, `x` is still 5. Same name, different worlds.

<details>
<summary>Answer</summary>

```rust
fn main() {
    let x: i32 = 5;

    {
        let x = 12;
        assert_eq!(x, 12);
    }

    assert_eq!(x, 5);
    println!("Success!");
}
```
</details>

---

### Exercise 6 — Shadowing + mutability

Remove **one line** so this compiles:

```rust
fn main() {
    let mut x: i32 = 1;
    x = 7;
    let x = x; // shadow — x is now immutable again
    x += 3;    // trying to mutate it
    println!("x = {}", x);
}
```

> **Hint:** When you shadow a variable, the new one starts fresh — immutable by default, even if the old one was mutable. You can't mutate an immutable variable, so one of these lines has to go.

<details>
<summary>Answer</summary>

Remove the `x += 3` line:

```rust
fn main() {
    let mut x: i32 = 1;
    x = 7;
    let x = x;
    println!("x = {}", x);
}
```
</details>

---

### Exercise 7 — Unused variables

This compiles but throws a warning. Fix it two ways — try both:

```rust
fn main() {
    let x = 5;
    println!("Done.");
}
```

> **Way 1:** Prefix the variable name with `_`  
> **Way 2:** Add `#[allow(unused_variables)]` above `fn main()`

<details>
<summary>Answer</summary>

Way 1:
```rust
fn main() {
    let _x = 5;
    println!("Done.");
}
```

Way 2:
```rust
#[allow(unused_variables)]
fn main() {
    let x = 5;
    println!("Done.");
}
```
</details>

---

### Exercise 8 — Destructuring

Fix so the code compiles:

```rust
fn main() {
    let (x, y) = (1, 2);
    x += 2;
    assert_eq!(x, 3);
    assert_eq!(y, 2);
    println!("Success!");
}
```

> **Hint:** Destructuring is just a `let`. If you need to mutate, you still need `mut`.

<details>
<summary>Answer</summary>

```rust
fn main() {
    let (mut x, y) = (1, 2);
    x += 2;
    assert_eq!(x, 3);
    assert_eq!(y, 2);
    println!("Success!");
}
```
</details>

---

### Exercise 9 — Destructuring assignment

Fill in the blanks so the asserts pass:

```rust
fn main() {
    let (mut x, mut y) = (1, 2);

    // reassign using destructuring (Rust 1.59+)
    (x, y) = (3, 4);

    assert_eq!(x, ___);
    assert_eq!(y, ___);
    println!("Success!");
}
```

> **Note:** Since Rust 1.59 you can destructure on the left side of `=` without `let` — as long as the variables are already declared.

<details>
<summary>Answer</summary>

```rust
fn main() {
    let (mut x, mut y) = (1, 2);

    (x, y) = (3, 4);

    assert_eq!(x, 3);
    assert_eq!(y, 4);
    println!("Success!");
}
```
</details>

---

### Round 10 — Write cold

Write a `main` function from scratch that:

- Declares a mutable variable `score` set to `10`
- Shadows it with a new `score` set to `score + 5`
- Asserts `score` equals `15`
- Prints `"Final score: 15"`

No hints. No starter.

<details>
<summary>Answer</summary>

```rust
fn main() {
    let mut score = 10;
    let score = score + 5;
    assert_eq!(score, 15);
    println!("Final score: 15");
}
```
</details>

---

## Track B — Contract

You're building a Solana subscription payment contract. Same concepts — applied to real contract logic.

### Exercise 1 — Initialize a variable

Fix so it compiles:

```rust
fn main() {
    let amount: u64;

    assert_eq!(amount, 1_000_000);
    println!("Amount set.");
}
```

> `u64` = a positive-only whole number. Solana payments are in lamports (1 SOL = 1,000,000,000 lamports) — always positive, can get huge.

<details>
<summary>Answer</summary>

```rust
fn main() {
    let amount: u64 = 1_000_000;

    assert_eq!(amount, 1_000_000);
    println!("Amount set.");
}
```
</details>

---

### Exercise 2 — Make a variable mutable

Fill in the blank. The contract needs to update a payment amount:

```rust
fn main() {
    let ___ amount: u64 = 500_000;
    amount += 500_000;
    assert_eq!(amount, 1_000_000);
    println!("Amount: {}", amount);
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let mut amount: u64 = 500_000;
    amount += 500_000;
    assert_eq!(amount, 1_000_000);
    println!("Amount: {}", amount);
}
```
</details>

---

### Exercise 3 — Fix a scope error

The contract tries to print the wallet address outside the block where it was declared. Fix it:

```rust
fn main() {
    {
        let wallet: &str = "ABC123";
    }

    println!("Wallet: {}", wallet);
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let wallet: &str = "ABC123";

    {
        // inner block can still see wallet
    }

    println!("Wallet: {}", wallet);
}
```
</details>

---

### Exercise 4 — Shadowing

A subscriber upgrades their plan. Use shadowing to replace `plan`:

```rust
fn main() {
    let plan = "basic";
    let plan = "___";
    assert_eq!(plan, "pro");
    println!("Plan: {}", plan);
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let plan = "basic";
    let plan = "pro";
    assert_eq!(plan, "pro");
    println!("Plan: {}", plan);
}
```
</details>

---

### Exercise 5 — Shadow to recalculate

The contract applies a discount. Shadow `price` to store the discounted value:

```rust
fn main() {
    let price: u64 = 1_000_000;
    let price = price / ___;
    assert_eq!(price, 500_000);
    println!("Discounted price: {}", price);
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let price: u64 = 1_000_000;
    let price = price / 2;
    assert_eq!(price, 500_000);
    println!("Discounted price: {}", price);
}
```
</details>

---

### Exercise 6 — Unused variable

The contract declares a `fee` variable but never uses it. Fix the warning two ways:

```rust
fn main() {
    let fee: u64 = 5000;
    println!("Contract ready.");
}
```

<details>
<summary>Answer</summary>

Way 1 — prefix with `_`:
```rust
fn main() {
    let _fee: u64 = 5000;
    println!("Contract ready.");
}
```

Way 2 — allow at the top:
```rust
#[allow(unused_variables)]
fn main() {
    let fee: u64 = 5000;
    println!("Contract ready.");
}
```
</details>

---

### Exercise 7 — Destructuring

The contract receives a payment split between two parties. Fix the blank:

```rust
fn main() {
    let (treasury, creator) = (800_000u64, 200_000u64);
    assert_eq!(treasury + creator, 1_000_000);
    println!("Treasury: {}, Creator: {}", treasury, creator);
}
```

This one already compiles — read it, run it, make sure you understand what's happening before moving on.

---

### Exercise 8 — Write cold

Write a `main` function from scratch that:

- Declares a `wallet` variable holding `"ABC123"`
- Declares a mutable `lamports` set to `500_000u64`
- Doubles `lamports`
- Asserts `lamports` equals `1_000_000`
- Prints `"Payment ready."`

<details>
<summary>Answer</summary>

```rust
fn main() {
    let wallet = "ABC123";
    let mut lamports = 500_000u64;
    lamports *= 2;
    assert_eq!(lamports, 1_000_000);
    println!("Payment ready.");
}
```
</details>
