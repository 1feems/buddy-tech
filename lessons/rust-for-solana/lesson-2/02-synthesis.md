# Lesson 2 — Functions — Synthesis

**Course:** Learning Rust for Solana
**Lesson:** 2
**Recording:** https://www.youtube.com/watch?v=io7MSlvYyWg&t=1145s
**Instructor:** Trevor Sullivan
**Added:** 2026-05-30

---

## 1. Overview

- Functions are named blocks of code you can call from anywhere in your program
- Every function must declare the type of each input it accepts
- If a function gives back a value, you declare the return type with `->`
- `format!` builds a new `String` by combining pieces of text
- `return` sends a value back to whoever called the function
- Rust will warn you if you define a function but never call it — `#[allow(dead_code)]` silences that warning during development

**Homework assigned:** None — solo YouTube tutorial

---

## 2. Why This Matters

Every concept in this lesson shows up directly in Solana programs:

| What you learn | Why it matters for Solana |
|---|---|
| **`fn` keyword** | Every instruction in an Anchor program is a function — `pub fn initialize(...)` |
| **Typed parameters** | Anchor instruction handlers take a `ctx: Context<T>` parameter — the type is always declared |
| **Return type with `->` and `Result<()>`** | Every Anchor instruction returns `Result<()>` — success or a typed error |
| **`format!` macro** | Used to build error messages and log strings inside programs |
| **Calling functions** | CPIs (cross-program invocations) are function calls from one Solana program to another |
| **Capturing return values** | Programs capture results from internal helpers to use in validation and state updates |

> You are not writing toy functions. You are learning the same structure as `pub fn transfer(ctx: Context<Transfer>, amount: u64) -> Result<()>` — the most common pattern in Anchor.

---

## 3. What You Need Before Starting

- Lesson 1 — you know what types are (`u64`, `&str`, `bool`), and you know that Rust is strict about types
- Understanding that variables are created with `let`

---

## 4. Key Terms

| Term | What it means |
|---|---|
| **Function** | A named block of code. Define it once, call it many times. |
| **`fn`** | The keyword that starts a function definition |
| **Parameter** | A typed input slot declared in the function signature: `first: &str` |
| **Argument** | The actual value passed in when calling the function: `"Shane"` |
| **Function body** | The code inside the `{}` curly braces |
| **Return type** | The type of value a function sends back. Written after `->`. |
| **`->`** | The arrow that separates the parameter list from the return type |
| **`String`** | An owned piece of text that lives on the heap — what `format!` gives you back |
| **`&str`** | A borrowed piece of text — what you typically pass into functions |
| **`format!`** | A macro that builds a new `String` from a template: `format!("{} {}", first, last)` |
| **`return`** | Sends a value back to the caller and exits the function |
| **`#[allow(dead_code)]`** | Tells Rust to allow a function that is never called — suppresses the warning |
| **Attribute** | A tag you put above a function or struct to change how Rust treats it |

---

## 5. Summary

A **function** is a named block of code you define once and can call as many times as you need. Functions let you avoid repeating the same logic in multiple places. More importantly, they let you break a complex program into small, named pieces — each one doing one job.

In Rust, every function that accepts values must declare the **type** of each value. You write `name: type` for each parameter. This is the same strictness from Lesson 1 — Rust needs to know exactly what kind of value is going in.

If a function sends a value back, you declare what type it returns by writing `-> type` after the parameter list. This is called the **return type**. The `->` arrow is how you read it: "this function takes X and gives back Y."

Inside the function, the `return` keyword sends the value back to whatever code called the function. The caller captures that value with `let`.

The `format!` macro works like `println!` but instead of printing to the screen, it hands you back a `String`. This is useful when you need to combine pieces of text into one value before returning it.

Rust will warn you if you define a function but never call it. During development when you are building up code step by step, `#[allow(dead_code)]` tells Rust "I know — I'll use it later."

---

## 6. Worked Examples, Step by Step

---

### Example 1 — Defining a function with typed parameters

**What Trevor typed:**

```rust
fn get_full_name(first: &str, last: &str) -> String {
    // body goes here
}
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `fn` | Starts the function definition |
| `get_full_name` | The name of the function — you choose this |
| `(first: &str, last: &str)` | Two parameters — each has a name and a type |
| `-> String` | This function will give back a `String` when called |
| `{ }` | The function body — where the code goes |

> **The point:** You have to declare parameter types. Rust does not guess. The `->` tells Rust and the reader what kind of value comes back.

---

### Example 2 — Building a String with `format!`

**What Trevor typed:**

```rust
fn get_full_name(first: &str, last: &str) -> String {
    let full_name = format!("{0} {1}", first, last);
    return full_name;
}
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `format!("{0} {1}", first, last)` | Builds a new `String`: slot 0 gets `first`, slot 1 gets `last`, space in the middle |
| `let full_name = ...` | Store the resulting `String` in a variable |
| `return full_name;` | Send that `String` back to whoever called this function |

**`format!` vs `println!`:**

| Macro | What it does with the result |
|---|---|
| `println!("...")` | Prints it to the screen immediately |
| `format!("...")` | Gives the result back to you as a `String` — you store it or return it |

> **The point:** `format!` is `println!` with the print removed. Use it when you need the text as a value, not just displayed on screen.

---

### Example 3 — Calling a function and capturing the return value

**What Trevor typed:**

```rust
fn main() {
    let my_result = get_full_name("Shane", "Jones");
    println!("Hello from {}", my_result);
}
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `get_full_name("Shane", "Jones")` | Call the function, pass in two string arguments |
| `let my_result = ...` | Capture what the function returns — store it in `my_result` |
| `println!("Hello from {}", my_result)` | Print the captured value |

**What printed:** `Hello from Shane Jones`

**Calling a function without capturing:**

```rust
get_full_name("Shane", "Jones");  // called, but return value is discarded
```

Rust allows this but warns that the return value is unused. If you need the result, always capture it with `let`.

---

### Example 4 — `#[allow(dead_code)]` for functions not yet called

**What Trevor typed:**

```rust
#[allow(dead_code)]
fn test_func() {
    // a function we wrote but haven't called yet
}
```

**The problem it solves:**
When you define a function during development but haven't wired it up yet, Rust warns: `function is never used`. The `#[allow(dead_code)]` attribute tells the compiler to skip that warning for this specific function.

| | Outer attribute `#[...]` | Inner attribute `#![...]` |
|---|---|---|
| Applies to | The item immediately below it | The item it is inside |
| Example | `#[allow(dead_code)]` above a function | `#![allow(unused)]` at the top of a file |

> **The point:** This is not a fix for bad code — it is a development tool. Remove it once you are actually calling the function.

---

## 7. Key Concepts Covered

### Parameters vs Arguments

People use these words interchangeably but they are different things:

- **Parameter** — the slot declared in the function: `first: &str`
- **Argument** — the actual value passed when calling: `"Shane"`

The parameter lives in the definition. The argument lives in the call.

### Why `-> String` not `-> &str`?

When you combine two `&str` values with `format!`, you get a brand new `String` — not a reference to existing text. The function creates new text and returns ownership of it to the caller. That is why the return type is `String`, not `&str`.

You will learn more about this in Lesson 3 (Ownership). For now: `format!` always gives you a `String`.

### Rust Reads Top to Bottom — Functions Are Different

Rust reads your code top to bottom at runtime, but function definitions can appear anywhere in the file. You can call a function that is defined below `main()` — Rust finds it when it compiles. This is different from some languages where everything must be defined before it is used.

---

## 8. Common Confusions

**"What is the difference between `String` and `&str`?"**
`&str` is a reference — it points to text that already exists somewhere. `String` is owned text that your code created and controls. `format!` always gives you a `String`. When passing text into a function, `&str` is usually the right choice.

**"Why does the function warn me it's unused?"**
Rust watches whether every function you write is actually called. If you define a function but never call it, it warns you. Use `#[allow(dead_code)]` during development. Delete unused functions in production code.

**"Can I skip the `-> Type` if the function doesn't return anything?"**
Yes. A function with no return type returns the **unit type** `()` automatically — the "nothing" type from Lesson 1. Most Anchor instruction handlers return `Result<()>` — a result that either contains nothing (success) or an error.

**"Do I have to write `return`?"**
In Rust, you can also return a value by writing an expression as the last line without a semicolon. Trevor uses `return full_name;` explicitly — both forms work. The explicit `return` is easier to read for beginners.

---

## 9. Q&A

*Watch the video, ask ChatGPT your questions, then paste the Q&A here and Claude will add it.*

---

## 10. Try This Before Moving On

**Exercise 1 — Write a simple function**
Define a function called `greet` that takes a `name: &str` parameter and returns a `String` that says "Hello, [name]!". Call it from `main` and print the result.

**Exercise 2 — Two parameters**
Write a function called `add_lamports` that takes `balance: u64` and `amount: u64` and returns `u64`. Return `balance + amount`. Call it and print the result.

**Exercise 3 — Use the dead_code attribute**
Write a function that you do not call from `main`. Run the code and read the warning Rust gives you. Then add `#[allow(dead_code)]` above the function and run again. Watch the warning disappear.

---

## 11. Connections

- **Exercise page:** [Exercise →](./05-exercise.md)
- **Homework:** None — solo tutorial
- **Next lesson:** Lesson 3 — Basic Modules. You will learn how to move your functions into separate files so `main.rs` does not become one giant pile of code.

---

## 12. On-Chain Connection

Here is what a real Anchor instruction handler looks like — it is a function with typed parameters and a return type, exactly what you practiced:

```rust
// An Anchor instruction — this is a function
pub fn transfer_payment(ctx: Context<Transfer>, amount: u64) -> Result<()> {
    let account = &mut ctx.accounts.payment_account;

    // helper function call — validates the amount
    validate_amount(amount)?;

    // update the account state
    account.balance += amount;
    account.is_paid = true;

    Ok(())  // return success — () is the unit type from Lesson 1
}

// helper function — takes a u64, returns nothing on success or an error
fn validate_amount(amount: u64) -> Result<()> {
    if amount == 0 {
        return Err(error!(MyError::ZeroAmount));
    }
    Ok(())
}
```

| Function concept from this lesson | Where it appears above |
|---|---|
| `fn` keyword | `fn transfer_payment(...)` and `fn validate_amount(...)` |
| Typed parameters | `ctx: Context<Transfer>`, `amount: u64` |
| Return type with `->` | `-> Result<()>` |
| Calling a function | `validate_amount(amount)?` inside the instruction |
| Capturing return / using result | `&mut ctx.accounts.payment_account` stores and uses the reference |

> **Note:** `pub` makes the function visible from outside the module. `Result<()>` is a special return type for error handling — you will learn about it in Lesson 8.

---

## 13. Source

- **Recording:** https://www.youtube.com/watch?v=io7MSlvYyWg&t=1145s
- **Transcript:** pipeline/transcripts/rust-solana/Functions and Modules/Rust Functions and Modules.rtfd/TXT.rtf
- **Instructor:** Trevor Sullivan
- **Course:** Learning Rust for Solana
- **Lesson:** 2
