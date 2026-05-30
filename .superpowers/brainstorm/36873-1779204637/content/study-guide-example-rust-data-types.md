# Study Guide — Lesson 1: Rust Data Types and Variables

> Use this after watching "Beginner's Guide to Rust Data Types and Variables", reading the synthesis, and asking follow-up questions.
> This page is for studying back the lesson. It should help you remember, understand, and practice.

---

## 1. Lesson Recap

This lesson teaches the basic building blocks Rust uses to store information. Every value in Rust has a type. A type tells Rust what kind of value something is: a whole number, a decimal number, true or false, one character, text, or a group of values.

Rust is strict about types. It does not treat `255` and `255.0` as the same thing. `255` is an integer, which means a whole number. `255.0` is a floating point value, which means a number with a decimal. Rust makes you convert values before mixing different types in math.

The lesson also explains variables. A variable is a named place where a value is stored. In Rust, you create a variable with `let`. Variables are immutable by default, which means they cannot change after they are created. If you want a variable to change later, you must use `mut`.

You also learned the difference between single values and grouped values. A `char` holds one character and uses single quotes, like `'A'`. A string slice, written as `&str`, holds text and uses double quotes, like `"Hello"`. A tuple groups different types together. An array groups values of the same type together. A slice lets you look at part of an array without copying the whole thing.

The main pattern is this: Rust wants you to be clear. What type is this value? Can it change? Are these two values the same kind of thing? Is this group mixed or all one type? Rust asks these questions before your program runs so fewer mistakes survive into real code.

---

## 2. Big Idea

Rust makes you be specific about what kind of value something is and whether that value is allowed to change.

If you remember only one thing, remember this:

Rust does not guess. It wants the type and rules to be clear before the program runs.

---

## 3. Key Concepts

### Variables and `let`

**What it means**

`let` creates a new variable. A variable is a name attached to a value.

**Why it matters**

Without variable names, your program would just have loose values with no way to refer to them later.

**Small example**

```rust
let age = 25;
```

This means: create a variable named `age` and store the value `25`.

**Remember this**

Use `let` when you create a new variable.

---

### Immutable vs Mutable Variables

**What it means**

Rust variables are immutable by default. That means the value is locked after it is set. To allow change, use `mut`.

**Why it matters**

This prevents accidental changes. Rust makes you say clearly when a value is supposed to change.

**Small example**

```rust
let score = 100;
// score = 50; // error

let mut health = 100;
health = 50; // works
```

**Remember this**

No `mut`, no change.

---

### Integers

**What it means**

Integers are whole numbers. Rust has signed integers and unsigned integers.

- Signed integers can be negative or positive: `i8`, `i16`, `i32`, `i64`, `i128`
- Unsigned integers can only be zero or positive: `u8`, `u16`, `u32`, `u64`, `u128`

**Why it matters**

If a value can never be negative, an unsigned integer often makes sense. If a value might go below zero, use a signed integer.

**Small example**

```rust
let x: i8 = -5;  // works
let y: u8 = 255; // works
```

**Remember this**

`i` can go negative. `u` cannot.

---

### Floating Point Values

**What it means**

Floating point values are numbers with decimals. Rust has `f32` and `f64`.

**Why it matters**

Rust separates whole numbers from decimal numbers because computers store them differently.

**Small example**

```rust
let price: f32 = 255.0;
```

**Remember this**

`255` and `255.0` are different types.

---

### Type Conversion With `as`

**What it means**

`as` converts one type into another type.

**Why it matters**

Rust will not do math between mismatched types unless you convert first.

**Small example**

```rust
let x: f32 = 255.0;
let y: u8 = x as u8 - 5;

println!("{}", y); // 250
```

**Remember this**

`as` means: treat this value as another type.

---

### Booleans

**What it means**

A boolean stores only `true` or `false`.

**Why it matters**

Booleans are used for yes/no logic: paid or not paid, active or inactive, online or offline.

**Small example**

```rust
let is_online = true;
let is_paid = false;
```

**Remember this**

A boolean is a switch: yes or no.

---

### Characters and Strings

**What it means**

A `char` is one character and uses single quotes. A string slice, `&str`, is text and uses double quotes.

**Why it matters**

Rust treats one character and a piece of text as different types.

**Small example**

```rust
let letter: char = 'A';
let name: &str = "Alice";
```

**Remember this**

Single quotes for one character. Double quotes for text.

---

### Tuples

**What it means**

A tuple groups values together. The values can have different types.

**Why it matters**

Tuples are useful when values belong together but are not all the same type.

**Small example**

```rust
let player = ("Alice", 500, true);

println!("{:?}", player);
```

**Remember this**

Tuple = mixed group.

---

### Arrays

**What it means**

An array groups values of the same type. Arrays have a fixed length.

**Why it matters**

Arrays are useful when you have a list of similar values.

**Small example**

```rust
let scores: [u8; 3] = [10, 20, 30];

println!("{:?}", scores);
```

**Remember this**

Array = same type, fixed length.

---

### Slices

**What it means**

A slice lets you look at part of an array. It borrows from the array instead of owning a new copy.

**Why it matters**

Slices let you work with a smaller window of data.

**Small example**

```rust
let ages: [u16; 6] = [40, 45, 50, 55, 60, 65];
let middle = &ages[1..4];

println!("{:?}", middle); // [45, 50, 55]
```

**Remember this**

A slice is a window into an array.

---

## 4. How To Read The Syntax

| Syntax | How to read it | What it means |
|---|---|---|
| `let age = 25;` | Let age equal 25 | Create a variable named `age` |
| `let mut score = 100;` | Let mutable score equal 100 | Create a variable that can change |
| `i8` | signed 8-bit integer | Whole number, can be negative |
| `u8` | unsigned 8-bit integer | Whole number, cannot be negative |
| `f32` | 32-bit floating point | Decimal number |
| `bool` | boolean | `true` or `false` |
| `char` | character | One character |
| `&str` | string slice | Text |
| `x as u8` | x as unsigned 8-bit integer | Convert `x` to `u8` |
| `{:?}` | debug print | Print values like tuples or arrays |
| `[u8; 3]` | array of three `u8` values | Fixed list of three unsigned 8-bit integers |
| `&ages[1..4]` | borrow ages from index 1 up to 4 | Slice of the array |

---

## 5. When To Choose Each Type

| If you need... | Use... | Example |
|---|---|---|
| A whole number that can go negative | Signed integer | `let temperature: i32 = -5;` |
| A whole number that cannot go negative | Unsigned integer | `let amount: u64 = 5000;` |
| A decimal number | Floating point | `let price: f32 = 19.99;` |
| True or false | Boolean | `let is_paid: bool = false;` |
| One character | `char` | `let grade: char = 'A';` |
| Text | `&str` | `let name: &str = "Alice";` |
| Mixed values grouped together | Tuple | `let user = ("Alice", 25, true);` |
| A fixed list of the same type | Array | `let scores = [10, 20, 30];` |
| Part of an array | Slice | `let middle = &scores[1..3];` |

The tutor rule:

Pick the type that matches what the value is supposed to mean.

---

## 6. Common Confusions

### Why does `.0` matter?

**Why it is confusing**

`255` and `255.0` look almost the same to a human.

**Clear answer**

Rust sees them as different types. `255` is an integer. `255.0` is a floating point value.

**Example**

```rust
let x: f32 = 255.0;
```

The `.0` tells Rust this is a decimal-style number.

---

### When do I use `let`?

**Why it is confusing**

Beginners often want to use `let` every time they mention a variable.

**Clear answer**

Use `let` only when creating a new variable.

**Example**

```rust
let score = 100;

println!("{}", score);
```

You do not write `let` inside `println!` because you are using an existing variable, not creating a new one.

---

### Why do I need `mut`?

**Why it is confusing**

In many languages, variables can change automatically.

**Clear answer**

Rust locks variables by default. `mut` tells Rust the value is allowed to change.

**Example**

```rust
let mut score = 100;
score = 50;
```

---

### Why can tuples mix types but arrays cannot?

**Why it is confusing**

Both tuples and arrays group multiple values.

**Clear answer**

Tuples are for grouped values that may be different types. Arrays are for lists of the same type.

**Example**

```rust
let person = ("Alice", 25, true); // tuple
let scores = [10, 20, 30];        // array
```

---

### What is `{:?}` in `println!`?

**Why it is confusing**

`println!("{}", value)` works for simple values, but not always for arrays or tuples.

**Clear answer**

`{:?}` means debug print. It tells Rust to print the value in a developer-friendly way.

**Example**

```rust
let scores = [10, 20, 30];
println!("{:?}", scores);
```

---

## 7. Beginner Traps

Watch out for these mistakes:

- Writing `255` when Rust expects `255.0`
- Trying to change a variable without `mut`
- Using single quotes for text, like `'Hello'`
- Putting mixed types into an array
- Forgetting arrays have a fixed length
- Expecting Rust to automatically convert types during math
- Forgetting that slice ranges exclude the ending index unless you use `..=`

---

## 8. Compiler Errors As Clues

Rust compiler errors are part of the learning process. Use them as clues.

| Error message | What Rust is trying to tell you | What to check |
|---|---|---|
| `expected '()', found integer` | You said this should be the unit type, but gave it a number | Check the variable type |
| `cannot assign twice to immutable variable` | You tried to change a locked variable | Add `mut` if the value should change |
| `mismatched types` | Two values or assignments do not have matching types | Check whether you mixed integer, float, string, etc. |
| `cannot apply unary operator '-' to type 'u8'` | You tried to make an unsigned value negative | Use a signed integer like `i8` |
| `the trait Display is not implemented` | Rust does not know how to print this with `{}` | Try debug print with `{:?}` |

---

## 9. Practice

### Drill 1 — Fix The Type

**Question**

Why does this fail?

```rust
let x: f32 = 255.0;
let y: u8 = x - 5;
```

**Your task**

Fix it.

**Check yourself**

```rust
let x: f32 = 255.0;
let y: u8 = x as u8 - 5;
```

Rust needed `x` converted from a float to an integer before subtracting.

---

### Drill 2 — Make It Mutable

**Question**

Why does this fail?

```rust
let score = 100;
score = 50;
```

**Your task**

Fix it.

**Check yourself**

```rust
let mut score = 100;
score = 50;
```

Rust only allows reassignment when the variable is mutable.

---

### Drill 3 — Tuple Or Array?

**Question**

Which one should you use?

1. A name, an age, and an online status
2. A list of test scores

**Check yourself**

1. Tuple, because the values have different types:

```rust
let user = ("Alice", 25, true);
```

2. Array, because the values are the same type:

```rust
let scores = [90, 85, 100];
```

---

### Drill 4 — Character Or String?

**Question**

Which one is a `char` and which one is a string slice?

```rust
let a = 'A';
let b = "A";
```

**Check yourself**

`a` is a `char` because it uses single quotes. `b` is a string slice because it uses double quotes.

---

### Drill 5 — Slice The Array

**Question**

Print only `20`, `30`, and `40`.

```rust
let scores: [u8; 5] = [10, 20, 30, 40, 50];
```

**Check yourself**

```rust
let scores: [u8; 5] = [10, 20, 30, 40, 50];
let middle = &scores[1..4];

println!("{:?}", middle);
```

---

## 10. Tiny Drills

These are short repetitions. They are not full homework. The goal is to make the types feel familiar.

### Tiny Drill 1 — Name The Type

For each line, say the type out loud:

```rust
let amount: u64 = 5000;
let is_paid: bool = false;
let payer: [u8; 32] = [0; 32];
let label: &str = "payment";
let grade: char = 'A';
```

Check yourself:

- `amount` is a `u64`
- `is_paid` is a `bool`
- `payer` is an array of 32 `u8` values
- `label` is a string slice
- `grade` is a character

### Tiny Drill 2 — Change Or Locked?

Which one can change?

```rust
let score = 100;
let mut health = 100;
```

Check yourself:

`health` can change because it has `mut`. `score` is locked.

### Tiny Drill 3 — Same Or Different?

Are these the same type?

```rust
let a = 255;
let b = 255.0;
```

Check yourself:

No. `a` is an integer. `b` is a floating point value.

---

## 11. Active Recall

Answer without looking:

1. What does `let` do?
2. What does `mut` allow?
3. Why are `255` and `255.0` different?
4. What does `as` do?
5. What is the difference between `char` and `&str`?
6. What is the difference between a tuple and an array?
7. Why do arrays have a fixed length?
8. What does a slice do?
9. Why does Rust care about types before the program runs?

If you cannot answer these, revisit the recap, key concepts, and practice drills.

---

## 12. Relevance To Solana & Blockchain

Solana programs handle accounts, balances, addresses, and state. Rust data types show up everywhere in that work.

- `u64` is commonly used for token amounts or lamports because balances cannot be negative.
- `bool` can track status, like whether a payment is complete.
- `[u8; 32]` can represent fixed-size byte data, like public keys or addresses.
- `mut` matters because account state must be explicitly writable before it can change.
- Arrays and slices matter when working with fixed-size data or borrowed views into data.

Small Solana-flavored example:

```rust
struct PaymentAccount {
    amount: u64,
    is_paid: bool,
    payer: [u8; 32],
}

let mut account = PaymentAccount {
    amount: 0,
    is_paid: false,
    payer: [0; 32],
};

account.amount = 5000;
account.is_paid = true;
```

**Blockchain memory hook**

When code handles money, the type tells Rust what kind of value is allowed.

---

## 13. Relevance To AI Agents

AI agents need reliable state. Even if an agent uses language models, the software around the agent still needs clear data types.

For an agent project, these concepts show up in:

- task status: `bool`
- token or credit balance: `u64`
- tool names or user messages: `&str`
- grouped data about an action: tuple or struct
- fixed identifiers: arrays of bytes
- changing state: `mut`

Small agent-flavored example:

```rust
let agent_name: &str = "Buddy";
let mut credits: u64 = 100;
let can_answer: bool = true;

credits = credits - 1;

println!("{} has {} credits left", agent_name, credits);
```

This code models a tiny part of an agent: it has a name, a balance, and a status.

**Agent memory hook**

An agent is only useful if its state is clear, safe, and updated on purpose.

---

## 14. What To Practice Next

- Create five variables with explicit types: `u64`, `bool`, `char`, `&str`, and `f32`
- Write one example that fails because of immutability, then fix it with `mut`
- Write one tuple with mixed values
- Write one array with values of the same type
- Create a slice from the middle of an array and print it with `{:?}`

---

## 15. Final Study Checklist

- [ ] I can explain the big idea in plain English
- [ ] I can identify the key syntax from this lesson
- [ ] I can avoid the beginner traps
- [ ] I can explain the common compiler errors
- [ ] I completed the practice drills
- [ ] I can explain the Solana/blockchain connection
- [ ] I can explain the AI agent connection
- [ ] I know what to practice next
