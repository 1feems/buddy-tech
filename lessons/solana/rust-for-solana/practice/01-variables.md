# Practice — Variables

Work through each exercise in the [Rust Playground](https://play.rust-lang.org).  
Read the explainer, paste the starter code, fix it, then move on.  
Check your answer only after you've tried.

---

## Quick reference

| Concept | What it means |
|---|---|
| `let x = 5` | Declare a variable and give it a value |
| `let mut x = 5` | Declare a variable you can change later |
| `i32` | A whole number — can be positive or negative |
| `u64` | A whole number — always positive, used for lamports |
| Scope | A variable only exists inside the `{ }` block where it was declared |
| Shadowing | Declaring a new variable with the same name — the new one takes over |
| Destructuring | Unpacking a tuple into separate variables in one line |

---

## Track A — Generic Rust

---

### Exercise 1 — Binding

In Rust, you declare a variable with the `let` keyword. But declaring it is not the same as giving it a value.

```rust
let x: i32; // declared, but empty — no value yet
```

You can't use a variable that has no value. If you try, Rust won't even compile your code. It will tell you right away: *"you used x but never gave it a value."*

The `: i32` part is a **type annotation** — it tells Rust what kind of value `x` will hold. `i32` means a signed 32-bit integer, which is just a whole number that can be positive or negative. We'll go deeper on number types in the next section. For now, think of it as: `i32` = whole number.

`assert_eq!(x, 5)` is a macro that checks whether `x` equals `5`. If they're not equal, the program immediately crashes with an error. If they are equal, the program keeps going.

**Fix this so it compiles:**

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

### Exercise 2 — Mutability

In Rust, every variable is **locked by default**. Once you give it a value, that value can't change.

```rust
let x = 5;
x = 10; // ❌ won't compile — x is locked
```

If you need to change a variable later, you have to say so upfront using `mut` (short for "mutable"):

```rust
let mut x = 5;
x = 10; // ✅ fine — x is mutable
```

This might feel strange coming from other languages. But it's one of Rust's superpowers — locking variables by default helps prevent bugs where something changes when you didn't mean it to.

**Fill in `___` so the code compiles and prints `x = 3`:**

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

### Exercise 3 — Scope

Every `{ }` block in Rust creates a **scope**. A variable declared inside a scope only exists inside that scope. Once the closing `}` is reached, the variable is gone.

```rust
fn main() {
    {
        let y = 5; // y lives here
    }
    println!("{}", y); // ❌ y is gone — this scope can't see it
}
```

Think of scopes like rooms. A variable declared in a room only exists in that room. You can't use it from the hallway.

**This won't compile. Fix it with the least amount of changes:**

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

<details>
<summary>Answer</summary>

Move `y` out of the inner block so both `println!` calls can see it:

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

Functions are their own scope too. A variable declared inside a function only exists inside that function.

```rust
fn say_hello() {
    let message = "hello"; // lives inside say_hello
}

fn main() {
    println!("{}", message); // ❌ main can't see message
}
```

The fix isn't to move the variable — it's to **call the function** from `main`. Every Rust program starts in `main`. If you write a function but never call it, it never runs.

**Fix this so `define_x()` runs and prints `"hello, world!"`:**

```rust
fn define_x() {
    let x: &str = "hello, world!";
    println!("{}", x);
}

fn main() {
    // nothing calls define_x yet
}
```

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

Shadowing means declaring a **new variable with the same name**. The new one takes over — the old one is hidden.

```rust
let x = 5;
let x = 10; // new x — shadows the old one
println!("{}", x); // prints 10
```

This is different from mutating. When you shadow, you're creating a brand new variable. The old one still exists in memory — it's just hidden. This means you can even change the *type*:

```rust
let x = 5;       // x is a number
let x = "five";  // x is now a string — totally fine with shadowing
```

With `mut` you can't do that — the type is locked.

Shadowing also works inside inner scopes. Inside the `{ }`, the inner `x` takes over. But once you leave that block, the outer `x` is back.

**Fill in the two blanks so the asserts pass:**

```rust
fn main() {
    let x: i32 = 5;

    {
        let x = 12;
        assert_eq!(x, ___); // which x is this?
    }

    assert_eq!(x, ___); // which x is this?
    println!("Success!");
}
```

<details>
<summary>Answer</summary>

```rust
fn main() {
    let x: i32 = 5;

    {
        let x = 12;
        assert_eq!(x, 12); // inside the block — x is 12
    }

    assert_eq!(x, 5); // back outside — x is 5 again
    println!("Success!");
}
```
</details>

---

### Exercise 6 — Shadowing + mutability

Here's a subtle one. When you shadow a variable, the new variable **starts fresh — immutable by default**, even if the old one was mutable.

```rust
let mut x = 1;
x = 7;         // fine — x is mutable
let x = x;     // shadow x — but this new x is immutable
x += 3;        // ❌ can't mutate — new x is locked
```

You can't mutate the shadowed version unless you add `mut` again.

**Remove one line so this compiles:**

```rust
fn main() {
    let mut x: i32 = 1;
    x = 7;
    let x = x;
    x += 3;
    println!("x = {}", x);
}
```

<details>
<summary>Answer</summary>

Remove `x += 3` — you can't mutate the shadowed (immutable) `x`:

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

If you declare a variable but never use it, Rust will give you a **warning** — not an error, just a heads-up that you have dead code.

```
warning: unused variable: `x`
```

There are two ways to silence this:

**Way 1 — prefix with `_`:** This tells Rust "I know this is unused, it's intentional."
```rust
let _x = 5; // no warning
```

**Way 2 — use an attribute:** This turns off the warning for the whole function.
```rust
#[allow(unused_variables)]
fn main() { ... }
```

**This compiles but throws a warning. Fix it both ways — try each one:**

```rust
fn main() {
    let x = 5;
    println!("Done.");
}
```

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

**Destructuring** lets you unpack a tuple into separate variables in one line.

A tuple is just a group of values packed together:
```rust
let point = (1, 2); // a tuple holding two numbers
```

Instead of pulling them out one at a time, you can unpack them all at once:
```rust
let (x, y) = (1, 2); // x = 1, y = 2
```

This is called destructuring — you're breaking the tuple apart into its pieces.

The same rules apply as regular `let`. If you need to mutate one of the variables, you add `mut` to just that one:
```rust
let (mut x, y) = (1, 2); // x is mutable, y is not
```

**Fix so the code compiles:**

```rust
fn main() {
    let (x, y) = (1, 2);
    x += 2;
    assert_eq!(x, 3);
    assert_eq!(y, 2);
    println!("Success!");
}
```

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

Since Rust 1.59, you can also destructure **without `let`** — as long as the variables are already declared.

```rust
let (mut x, mut y) = (1, 2); // declare both
(x, y) = (10, 20);           // reassign both at once — no let needed
```

This is called a **destructuring assignment**. You're not creating new variables — you're just updating the existing ones in one line instead of two.

**Fill in the blanks so the asserts pass:**

```rust
fn main() {
    let (mut x, mut y) = (1, 2);

    (x, y) = (3, 4);

    assert_eq!(x, ___);
    assert_eq!(y, ___);
    println!("Success!");
}
```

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

### Exercise 10 — Write cold

You've seen all the pieces. Now write it from scratch — no starter code, no hints.

Write a `main` function that:

- Declares a mutable variable `score` set to `10`
- Shadows it with a new `score` set to `score + 5`
- Asserts `score` equals `15`
- Prints `"Final score: 15"`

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

---

### Exercise 1 — Binding

Same as Track A, but with `u64` instead of `i32`.

`u64` is an **unsigned** 64-bit integer — meaning it can only hold positive numbers. In Solana, all payment amounts are measured in **lamports** (1 SOL = 1,000,000,000 lamports). Lamports are always positive and can get very large — that's why we use `u64`.

**Fix so it compiles:**

```rust
fn main() {
    let amount: u64;

    assert_eq!(amount, 1_000_000);
    println!("Amount set.");
}
```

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

### Exercise 2 — Mutability

The contract needs to update a payment amount after it's set.

**Fill in `___` so the code compiles:**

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

### Exercise 3 — Scope

The contract tries to use a wallet address that was declared in an inner block. The outer scope can't see it.

**Fix it:**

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

A subscriber upgrades their plan. Use shadowing to replace the old plan name with the new one.

**Fill in `___`:**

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

The contract applies a 50% discount. Shadow `price` to store the new value — same variable name, new calculation.

**Fill in `___`:**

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

The contract has a `fee` variable that was declared but never used. The compiler is warning you about it.

**Fix the warning two ways:**

```rust
fn main() {
    let fee: u64 = 5000;
    println!("Contract ready.");
}
```

<details>
<summary>Answer</summary>

Way 1:
```rust
fn main() {
    let _fee: u64 = 5000;
    println!("Contract ready.");
}
```

Way 2:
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

The contract splits a 1 SOL payment between two parties: 80% to treasury, 20% to the creator.

**This already compiles — run it, read it, make sure you understand what's happening:**

```rust
fn main() {
    let (treasury, creator) = (800_000u64, 200_000u64);
    assert_eq!(treasury + creator, 1_000_000);
    println!("Treasury: {}, Creator: {}", treasury, creator);
}
```

<details>
<summary>What's happening here</summary>

`(800_000u64, 200_000u64)` is a tuple holding two `u64` values.  
`let (treasury, creator) = ...` unpacks them into two separate variables.  
The `u64` suffix after the number just tells Rust what type it is — same as `: u64` in a type annotation.
</details>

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
