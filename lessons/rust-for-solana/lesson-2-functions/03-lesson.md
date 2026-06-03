# Lesson 2: Functions

> **Course:** Learning Rust for Solana
> **Concept:** Functions let you name a block of code, give it typed inputs, and get a typed output back — the same structure used in every Solana instruction
> **Builds on:** Lesson 1 — Rust Data Types and Variables (you need to know what types are before you can declare parameter types)

---

## What This Is

A **function** is a named block of code that you define once and can call from anywhere in your program.

Functions take typed inputs (called parameters), do some work, and optionally give a value back (the return value). Every Anchor instruction handler you will ever write is a function. Learning to write one properly is the single most important structural skill in Rust for Solana.

---

## Why Practitioners Use It

Without functions, every piece of logic has to be written inline — once for each place you need it. When something changes, you update it in every place. When you make a mistake, you have made it in every place.

Functions solve this by giving a name to a unit of logic. You define it once. Every caller uses the same definition. In Solana programs, this matters because:

- Every instruction your program handles is a function call from a client or another program
- Helper logic — fee calculations, account validation, balance checks — lives in functions you call from instruction handlers
- Cross-program invocations (CPIs) are literally function calls from your Solana program into another program

**What goes wrong without functions:**
- The same balance check written in three instruction handlers — one gets updated, two have the old bug
- `main.rs` becomes unreadable because all logic is piled into one place
- A mistake in shared logic requires finding and fixing every copy

---

## Mental Model

> **Think of it like:** A vending machine.

You tell the machine what you want (arguments), it does its thing, and it gives you back something (return value). You do not need to know how the machine works inside — just what goes in and what comes out. The machine can be used by anyone who knows the interface: what to put in, what to expect back.

The machine's label on the outside is the function signature: `get_full_name(first: &str, last: &str) -> String`. That label tells you everything about the contract — no need to read the wiring inside.

---

## The Concept

### Key Terms

| Term | What it means | When you use it |
|---|---|---|
| `fn` | The keyword that starts a function definition | Every time you define a function |
| Parameter | A typed input slot in the function signature: `name: &str` | When your function needs values from the caller |
| Argument | The actual value passed when calling: `"Shane"` | When you call a function |
| `->` | Arrow separating parameters from return type | When your function gives a value back |
| Return type | The type of value the function sends back | Declared after `->` |
| `return` | Sends a value back to the caller and exits the function | At the end of a function with a return value |
| `String` | An owned piece of text — what `format!` gives you | When combining text pieces into one new value |
| `format!` | Macro that builds a new `String` from a template | When you need the result as a value, not printed |
| `#[allow(dead_code)]` | Tells Rust to skip the "function never used" warning | During development, before wiring everything together |

---

### How It Works

A function has three parts:

1. **Signature** — the name, the parameters with types, and the return type
2. **Body** — the code between `{` and `}`
3. **Return** — the value sent back with `return`, or the last expression without a semicolon

```
fn function_name(param1: Type, param2: Type) -> ReturnType {
    // body
    return value;
}
```

**Calling a function** means writing its name followed by the arguments in parentheses:

```
let result = function_name(arg1, arg2);
```

Rust evaluates the function body, gets the return value, and stores it in `result`.

---

## The Syntax

```rust
// Defining a function that takes two string slices and returns a String
fn get_full_name(first: &str, last: &str) -> String {
    //  ↑ name       ↑ parameter ↑ type     ↑ return type

    // format! builds a new String by combining first, space, and last
    let full_name = format!("{0} {1}", first, last);

    // return sends full_name back to whoever called this function
    return full_name;
}

// Calling the function from main
fn main() {
    // "Shane" and "Jones" are the arguments — they fill the first and last parameters
    let my_result = get_full_name("Shane", "Jones");

    // my_result now holds the String "Shane Jones"
    println!("Hello from {}", my_result);  // prints: Hello from Shane Jones
}
```

**What each part means:**

| Part | What it does | Required or optional |
|---|---|---|
| `fn` | Starts the function definition | Required |
| `get_full_name` | The function name — you choose this | Required |
| `(first: &str, last: &str)` | Parameter list — name then type for each | Required (can be empty `()`) |
| `-> String` | Return type — what the function gives back | Required only if the function returns a value |
| `format!("{0} {1}", first, last)` | Builds a new `String` from the two parameters | Part of body — your logic |
| `return full_name;` | Sends the value back to the caller | Required if return type is declared |

---

## Practical Use Cases

| Use Case | What it looks like | Why functions are needed here |
|---|---|---|
| Token program — validate a transfer amount | `fn validate_amount(amount: u64) -> Result<()>` | Same validation logic runs before every transfer instruction |
| NFT program — compute a royalty fee | `fn compute_fee(price: u64, basis_points: u64) -> u64` | Fee math is called from both mint and transfer instructions |
| Staking program — check lock period | `fn is_unlocked(locked_until: u64, now: u64) -> bool` | Any instruction that touches a locked account runs this check first |
| DeFi protocol — format an error message | `fn format_error(code: u32) -> String` | Error messages built inside handlers before being logged |
| Any program — CPI to Token Program | `invoke(&transfer_ix, &accounts)?` | CPIs are function calls — same concept, crossing program boundaries |

---

## Real Example

# Real Example

Scenario: A token program wants to check if a transfer amount is valid before sending tokens.

```rust
fn validate_amount(amount: u64) {
    if amount == 0 {
        println!("Invalid transfer amount");
    }
}

fn main() {
    validate_amount(100);
}
```

# What To Notice

## `fn validate_amount`

Creates a function named `validate_amount`.

A function is a reusable block of logic.

---

## `(amount: u64)`

This function expects an input called `amount`.

* `amount` → the parameter name
* `u64` → the type of value allowed

`u64` means:

* positive whole numbers
* no decimals
* no negative numbers

---

## `validate_amount(100)`

Calls the function and passes in the value `100`.

Here:

* `100` is the argument
* `amount` receives the value inside the function

So during execution:

```rust
amount = 100
```

---

## `if amount == 0`

Checks whether the transfer amount is invalid.

If the amount is `0`, the program prints:

```rust
Invalid transfer amount
```

---

# Program Flow

```text
main()
   ↓
validate_amount(100)
   ↓
amount = 100
   ↓
is amount == 0?
   ↓
No
   ↓
do nothing
```

---

# Why This Matters

Without functions, programs would need to rewrite the same validation logic every time a transfer happens.

Functions allow programs to:

* reuse logic
* organize code
* reduce repetition
* keep programs easier to maintain

Instead of rewriting the check every time, the program can simply call:

```rust
validate_amount(amount);
```

whenever validation is needed.

---

# Important Concept

A function usually follows this pattern:

```text
Input → Logic → Output
```

In this example:

```text
amount → check if zero → maybe print warning
```

---

# Note

Later lessons will introduce concepts like:

* `pub`
* `Context<T>`
* `Result<()>`
* `?`

These are part of Anchor and Rust error handling.

For now, focus on understanding the core structure:

```rust
fn function_name(parameter: type) {
    // logic
}
```

That pattern is the foundation used throughout Rust and Solana development.

---

## Common Practitioner Mistakes

| Mistake | What goes wrong | How to avoid it |
|---|---|---|
| Declaring `-> String` but returning `&str` | Compiler error: return type mismatch | Remember: `format!` gives you a `String`; string literals are `&str` — check what your return expression actually produces |
| Forgetting to capture the return value | The function runs but you lose the result | Always `let result = my_function(...)` when the function returns something you need |
| Writing the same logic in multiple instruction handlers | One copy gets fixed, others still have the bug | Extract repeated logic into a named helper function and call it from each instruction |
| Using `#[allow(dead_code)]` in production code | Dead code stays in the program forever | It is a development shortcut only — remove unused functions before merging |
| Passing a `String` where `&str` is expected | Compiler error: type mismatch | Pass a reference: `&my_string` instead of `my_string`, or change the parameter type |

---

## When NOT to Use This

- **Don't create a function for logic used exactly once.** Don't create extra functions (`fn`) for tiny logic that only happens once. If the same output can be written clearly inside the current function, inline code is usually simpler. Functions become useful when logic is reused, grows larger, or helps organize the program.

- **Don't return `String` when `&str` will do.** If your function just passes through text that already exists, returning a reference (`&str`) avoids an unnecessary allocation.


---

## Connection Forward

- **Next lesson:** Lesson 3 — Basic Modules. Now that you can write functions, you will learn how to move groups of related functions into separate files so your codebase stays organized.
- **In Solana:** Every instruction handler you write for an Anchor program is a function with this exact structure. When you reach Lesson 17 (Solana and Anchor Introduction), `pub fn` will already feel familiar.

---

## 3 Things to Remember

1. Every function parameter needs a type — Rust does not guess what kind of value you are passing in
2. `format!` builds a `String`; `println!` prints and gives nothing back — when you need the result as a value, use `format!`
3. If a function returns something, always capture it with `let` — otherwise the return value is discarded
