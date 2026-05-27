# Lesson 1 — Rust Data Types and Variables — Synthesis

**Course:** Learning Rust for Solana
**Lesson:** 1
**Recording:** https://www.youtube.com/watch?v=MJrBLTHJPCo&t=121s
**Instructor:** Trevor Sullivan
**Added:** 2026-05-27

---

## 1. Overview

- Every value in Rust has a **type** — a label that tells Rust what kind of thing it is
- Types include whole numbers, decimal numbers, true/false, text, and groups of values
- Variables in Rust **cannot be changed** after you set them — unless you say so
- Rust catches type mistakes **before your program runs**, not after

**Homework assigned:** None — solo YouTube tutorial

---

## 2. Why This Matters

Every concept in this lesson shows up directly in Solana programs. Here is why each one matters to you:

| What you learn | Why it matters for Solana |
|---|---|
| **Integers** | Every payment amount on Solana is stored as `u64` — a whole number that cannot go negative |
| **Booleans** | You use `bool` to track status on-chain — `is_paid: bool`, `is_verified: bool` |
| **String pointers** | Labels, names, and IDs stored in accounts are text values |
| **Floats** | Mostly avoided in Solana — payment math uses integers to prevent rounding errors |
| **Unit type** | Solana functions that do something but return nothing use the unit type |
| **Type coercion** | Converting between integer sizes is common when reading account data |
| **Variable mutability** | When your program receives a payment and updates account state, that account must be mutable |
| **Chars and arrays** | A Solana wallet address is stored as `[u8; 32]` — an array of 32 small unsigned integers |

> You are not learning types as an abstract exercise. You are learning the exact building blocks you will use the first time you write a program that moves money on Solana.

---

## 3. What You Need Before Starting

- A basic idea of what a variable is — think of it as a **labelled box** that holds one value
- Rust installed (covered in the previous video)

---

## 4. Key Terms

| Term | What it means |
|---|---|
| **Data type** | The kind of value a box can hold — number, text, true/false, etc. |
| **Unit type `()`** | Rust's way of saying "this box is empty and that's intentional" |
| **Integer** | A whole number — no decimal point |
| **Signed integer** | A whole number that can be positive **or** negative |
| **Unsigned integer** | A whole number that can only be **positive** — no negatives allowed |
| **i8, i16, i32, i64, i128** | Signed integer sizes — the number tells you how much memory it uses |
| **u8, u16, u32, u64, u128** | Unsigned integer sizes — same idea, positive only |
| **Floating point** | A number with a decimal point — like `3.14` or `99.99` |
| **f32, f64** | The two floating point types — 32-bit and 64-bit |
| **Type coercion** | Telling Rust to treat a value as a different type — done with the `as` keyword |
| **bool** | A value that is either `true` or `false` — nothing else |
| **Immutable** | Cannot be changed after it is set — this is the **default** in Rust |
| **mut** | The keyword that allows a variable to change |
| **char** | A single character — written with **single quotes** like `'A'` |
| **&str** | A piece of text — written with **double quotes** like `"hello"`. The `&` means "I'm looking at this value, not owning it" — you will learn more about ownership later, but for now just read `&str` as "a piece of text." |
| **Tuple** | A group of values that can be **different types** — like a name and an age together |
| **Array** | A group of values that must all be the **same type** |
| **Slice** | A window into part of an array — reads from it without making a copy |

---

## 5. Summary

In Rust, every value has a **type** — a label that tells the program exactly what kind of thing it is. A whole number is not the same as a decimal number. A single letter is not the same as a word. Rust treats these as completely different things and will not let you mix them up.

The **unit type** `()` is how Rust represents nothing. Not zero, not empty text — just the absence of a value. It is Rust's version of "this box exists but it is intentionally empty."

**Integers** are whole numbers. Rust gives you two kinds: signed (can be negative) and unsigned (positive only). The size — 8, 16, 32, 64, or 128 bits — controls how large the number can get. The bigger the size, the more memory it uses. You pick the smallest size that fits your data.

**Floating point** numbers have decimal points — `3.14`, `99.0`. Rust has two sizes: `f32` and `f64`. You cannot do math between a float and an integer without converting first.

**Booleans** are the simplest type — either `true` or `false`. Nothing in between.

**Variables are immutable by default.** Once you set a value, Rust locks it. If you need to update a value later, you must write `mut` when you declare the variable. Without it, any attempt to change the value is a compiler error.

**Characters and strings are different things.** A `char` holds exactly one character and uses single quotes. A string (`&str`) holds any amount of text and uses double quotes. The quote style you use determines the type.

**Tuples** let you group values of different types together — a name, an age, and a status all in one place. **Arrays** group values of the same type — a list of numbers, for example. **Slices** let you look at part of an array without making a copy of it.

---

## 6. Worked Examples, Step by Step

---

### Example 1 — The unit type: a box that holds nothing

**What Trevor typed:**

```rust
let x: () = ();
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `let x` | Create a variable named `x` |
| `: ()` | The type of `x` is the unit type — an intentionally empty box |
| `= ()` | The value stored in `x` is also the unit type — the only thing that fits |

**What happened:** The program compiled fine. No output — there is nothing to print.

**Then Trevor tried this:**

```rust
let x: () = 5;  // error
```

The compiler rejected it immediately: *expected `()`, found integer.* You cannot put an integer into a box labelled "empty."

> **The point:** Types are not suggestions. If you label a box for one thing, Rust will not let you put something else inside.

---

### Example 2 — Signed vs unsigned integers

First, what is a **bit**? A bit is the smallest unit of storage in a computer — it can only be `0` or `1`. Eight bits make one byte. When you pick an integer type like `i8` or `u8`, the number tells you how many bits of memory to use.

**Signed (`i8`) vs Unsigned (`u8`) — side by side:**

| | Signed `i8` | Unsigned `u8` |
|---|---|---|
| Negative values? | ✅ Yes | ❌ No |
| One bit reserved for sign? | ✅ Yes | ❌ No |
| Maximum value | 127 | 255 |
| Minimum value | -128 | 0 |

**What Trevor typed and what happened:**

```rust
let x: i8 = -5;   // ✅ works — signed allows negatives
let x: u8 = -5;   // ❌ error — unsigned cannot be negative
let x: u8 = 255;  // ✅ works — 255 is within unsigned range
let x: i8 = 255;  // ❌ error — 255 is too large for signed 8-bit
```

**What happened:** The compiler caught both errors before the program ran.

> **The point:** Unsigned integers hold larger positive numbers. Signed integers handle negatives. Pick based on whether your value can ever go below zero.

---

### Example 3 — Floating point numbers and why types must match

**What Trevor typed:**

```rust
let x: f32 = 255.0;   // the .0 tells Rust this is a float, not an integer
let y: u8  = x - 5;   // ❌ error — can't subtract an integer from a float
```

**What happened:** Compiler error — *mismatched types.*

> **The point:** Rust will not do math across different types, even when it seems obvious. You have to convert first.

---

### Example 4 — Type coercion: converting with `as`

**What Trevor typed:**

```rust
let x: f32 = 255.0;
let y: u8  = x as u8 - 5;
println!("{}", y);
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `x as u8` | Convert `x` from a float to an unsigned 8-bit integer |
| `- 5` | Now both sides are `u8`, so the subtraction works |
| `println!("{}", y)` | Print the result |

**What happened:** Printed `250`. The conversion worked.

> **The point:** When you need to use two different types together, use `as` to convert one of them. Rust makes you do this on purpose — so you always know exactly what type you are working with.

---

### Example 5 — Booleans and the `mut` keyword

**What Trevor typed (first attempt — broken):**

```rust
let i_am_old: bool = true;
i_am_old = false;  // ❌ error
```

**The error:** *cannot assign twice to immutable variable `i_am_old`*

**What Trevor typed (fixed):**

```rust
let mut i_am_old: bool = true;
i_am_old = false;
println!("{}", i_am_old);  // prints: false
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `bool` | This variable can only hold `true` or `false` |
| `mut` | I am giving permission to change this variable later |
| Without `mut` | Rust locks the variable the moment you set it |

> **The point:** Variables are locked by default. If you need to update a value, write `mut`. If you do not write it, Rust assumes you never want that value to change — and enforces it.

---

### Example 6 — Single character vs text string

**What Trevor typed:**

```rust
let a = 'A';      // char — single quotes → one character
let b = "hello";  // &str — double quotes → text string
```

**The rule in a box:**

| Quote style | Type | What it holds |
|---|---|---|
| Single `' '` | `char` | Exactly **one** character |
| Double `" "` | `&str` | Any length of text |

**What happens if you break the rule:**

```rust
let c = 'ab';  // ❌ error — only one character allowed inside single quotes
```

> **The point:** The quote style you use is not cosmetic — it changes the type. Single quotes = one character. Double quotes = text.

---

### Example 7 — Tuples: grouping different types

**What Trevor typed:**

```rust
let name = ("Trevor", "Sullivan", 40u8);
println!("{:?}", name);
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `("Trevor", "Sullivan", 40u8)` | A tuple — parentheses with values separated by commas |
| `40u8` | The number 40, stored as an unsigned 8-bit integer |
| `{:?}` | Debug print — used when Rust's normal print doesn't know how to show a tuple |

**What happened:** Printed `("Trevor", "Sullivan", 40)`.

> **The point:** A tuple lets you bundle values of different types into one thing. First name, last name, age — all together.

---

### Example 8 — Arrays: grouping the same type

**What Trevor typed:**

```rust
let ages: [u16; 6] = [40, 45, 50, 55, 60, 65];
println!("{:?}", ages);
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `[u16; 6]` | An array of unsigned 16-bit integers, exactly 6 items |
| All same type | You cannot mix strings and numbers in an array |
| `{:?}` | Debug print, same as with tuples |

**Tuple vs Array — quick comparison:**

| | Tuple | Array |
|---|---|---|
| Types inside | Can be different | Must all be the same |
| How to write | `(val, val)` | `[val, val]` |

---

### Example 9 — Slices: a window into part of an array

**What Trevor typed:**

```rust
let ages: [u16; 6] = [40, 45, 50, 55, 60, 65];

let window  = &ages[1..4];   // items at index 1, 2, 3  (4 is excluded)
let window2 = &ages[1..=4];  // items at index 1, 2, 3, 4 (4 is included)
```

**How array indexes work:**

```
Index:   0    1    2    3    4    5
Value:  [40,  45,  50,  55,  60,  65]
```

**What `[1..4]` means:** Start at index 1, stop before index 4.
Result: `[45, 50, 55]`

**What `[1..=4]` means:** Start at index 1, include index 4.
Result: `[45, 50, 55, 60]`

> **The point:** A slice reads part of an array without making a copy. The `&` means "look at this, don't duplicate it." The `..` defines the range.

---

## 7. Key Concepts Covered

### Variables are locked by default

In Rust, once you set a variable, it stays that value. Forever. Unless you write `mut`.

This is not a bug. It is a feature. It means you always know that a value hasn't changed somewhere in your code without you realising it.

```rust
let x = 5;        // locked — cannot change
let mut y = 5;    // unlocked — can change
y = 10;           // ✅ fine
x = 10;           // ❌ compiler error
```

### Signed vs unsigned — pick by the job

Ask yourself: can this value ever be negative? If yes, use signed (`i32`, `i64`). If no, use unsigned (`u32`, `u64`). Unsigned gives you a larger positive range for the same memory size.

### Rust will not convert types automatically

If you try to do math with a float and an integer, Rust will stop you. Use `as` to convert first. This is annoying once and saves you from a whole category of hard-to-find bugs forever.

### Single quotes vs double quotes

Not cosmetic. Single quotes make a `char` (one character). Double quotes make a `&str` (text). They cannot be swapped.

---

## 8. Common Confusions

**"Why won't Rust let me change my variable?"**
You need to add `mut` when you declare it: `let mut x = 5;`. Without it, Rust treats the value as final.

**"Why can't I do math with a float and an integer?"**
Rust does not mix types. Convert one of them first using `as`: `x as u8`.

**"What is `{:?}` in `println!`?"**
The `?` switches to debug mode — it tells Rust to print whatever is there, even if Rust does not know the usual way to format it. Tuples and arrays need this.

**"What is the difference between `i32` and `u32`?"**
`i32` holds -2 billion to +2 billion. `u32` holds 0 to +4 billion. Same memory, different range, because `u32` uses the sign bit for value instead.

---

## 9. Q&A

*Watch the video, ask ChatGPT your questions, then paste the Q&A here and Claude will add it.*

---

## 10. Try This Before Moving On

**Exercise 1 — Feel the lock**
In a Rust file, write:
```rust
let price: u64 = 1000;
price = 2000;
```
Run it with `cargo run`. Read the error. Now add `mut` and run it again.

**Exercise 2 — Build a tuple**
Create a tuple that holds your first name (`&str`), your age (`u8`), and whether you have written Rust before (`bool`). Print it with `println!("{:?}", your_tuple);`.

**Exercise 3 — Slice an array**
Create this array:
```rust
let scores: [u8; 5] = [10, 20, 30, 40, 50];
```
Print only the middle three values using a slice.

---

## 11. Connections

- **Exercise page:** Coming soon
- **Homework:** None — solo tutorial
- **Next lesson:** Lesson 2 — Functions and Control Flow. Now that you can store values, you will learn how to make decisions with them and pass them between parts of your program.

---

## 12. On-Chain Agent Payment Connection

Here is what a basic Solana payment account actually looks like in Rust — using the exact types from this lesson:

```rust
// A Solana account that tracks whether a payment has been received
struct PaymentAccount {
    amount:      u64,   // payment in lamports — must be unsigned, can't go negative
    is_paid:     bool,  // has the payment been confirmed?
    payer:       [u8; 32], // the wallet address that sent the payment
}
```

And when your program processes a payment and updates the account:

```rust
let mut account = PaymentAccount {
    amount:  0,
    is_paid: false,
    payer:   [0u8; 32],
};

// payment arrives — update the account
account.amount  = 1_000_000;  // u64 — one million lamports = 0.001 SOL
account.is_paid = true;        // bool — flip the status flag
```

> Every type you learned in this lesson is doing real work here. `u64` holds the money. `bool` tracks the status. `[u8; 32]` holds the address. `mut` allows the account to be updated when the payment arrives.

---

## 13. Source

- **Recording:** https://www.youtube.com/watch?v=MJrBLTHJPCo&t=121s
- **Transcript:** lessons/rust-for-solana/Beginner's Guide to Rust Data Types and Variables 🦀 .rtf
- **Instructor:** Trevor Sullivan
- **Course:** Learning Rust for Solana
- **Lesson:** 1
