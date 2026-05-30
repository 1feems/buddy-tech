# Lesson 3 — Basic Modules — Synthesis

**Course:** Learning Rust for Solana
**Lesson:** 3
**Recording:** https://www.youtube.com/watch?v=io7MSlvYyWg&t=1145s (modules section, ~9:36)
**Instructor:** Trevor Sullivan
**Added:** 2026-05-30

---

## 1. Overview

- A module is a named container that groups related functions and code
- Move functions out of `main.rs` by creating a separate `.rs` file
- Declare it as a module in `main.rs` with `pub mod filename;`
- Functions inside a module are **private by default** — add `pub` to make them accessible
- Call a module's function using the path: `module_name::function_name(args)`
- Modules can contain child modules — path becomes `parent::child::function_name(args)`

**Homework assigned:** None — solo YouTube tutorial

---

## 2. Why This Matters

| What you learn | Why it matters for Solana |
|---|---|
| **Separate files for logic** | Anchor programs split instructions, state (accounts), and errors across separate files |
| **`pub mod` declaration** | Anchor's `lib.rs` declares modules with `pub mod` — same syntax, same rule |
| **`pub fn` for visibility** | Anchor instruction handlers must be `pub fn` — private functions can't be called by clients |
| **`module::function` paths** | You will call functions from other modules constantly in Anchor programs |
| **Child modules** | Anchor programs use nested module paths like `program::instructions::transfer` |

> In Anchor, `lib.rs` plays the role of `main.rs`. It declares the program's instruction modules. Every instruction is a `pub fn` in a module. If you wrote `fn` without `pub`, clients could never call your instruction.

---

## 3. What You Need Before Starting

- Lesson 2 — you know how to write a function with typed parameters and a return type
- A Cargo project on your machine (`cargo new my_project`) — this lesson requires multiple files

---

## 4. Key Terms

| Term | What it means |
|---|---|
| **Module** | A named container for functions and other items. Think of it as a folder for your code. |
| **`mod`** | The keyword that declares a module |
| **`pub mod helpers;`** | Declare a public module backed by the file `helpers.rs` |
| **`pub fn`** | Make a function visible and callable from outside its module |
| **Private by default** | Rust hides everything inside a module unless you explicitly write `pub` |
| **`::` (double colon)** | The separator in a module path — reads as "inside" |
| **Path** | The full address of a function: `helpers::get_full_name` |
| **Child module** | A module declared inside another module, using `mod` inside `{ }` |
| **Nested path** | The path through parent and child: `helpers::name_helpers::function_name` |
| **`unresolved module`** | Rust error when the `.rs` file declared by `pub mod` cannot be found |

---

## 5. Summary

When a Rust project starts to grow, putting everything in `main.rs` becomes a problem. The file gets long, unrelated functions sit next to each other, and it becomes hard to find anything.

Rust's module system solves this by letting you move code into separate files. Each file becomes a **module** — a named container. You tell Rust about the file by writing `pub mod filename;` in `main.rs`. The name you write in the `mod` declaration must match the filename exactly (without the `.rs`).

Once a file is declared as a module, you reach its functions using a **path**: `module_name::function_name`. The `::` is the separator — it reads as "inside." `helpers::get_full_name` means "the function `get_full_name` inside the `helpers` module."

But there is a catch: **everything in a module is private by default.** If you move a function to `helpers.rs` and call it as `helpers::get_full_name()`, Rust will say the function is private — even though it is right there in your project. You have to write `pub fn` instead of `fn` to make the function callable from outside its module.

Modules can also contain **child modules** — a module declared inside another module using `pub mod child_name { ... }` with curly braces. The path grows to include each level: `helpers::name_helpers::function_name`.

---

## 6. Worked Examples, Step by Step

---

### Example 1 — Moving a function to a separate file

**What Trevor did:**

Started with `get_full_name` in `main.rs`. Cut it out and pasted it into a new file called `helpers.rs`. This left `main.rs` unable to find the function.

**The error:**

```
error[E0425]: cannot find function `get_full_name` in this scope
```

**Why:** The function is no longer in `main.rs`. Rust does not automatically look in other files.

---

### Example 2 — Declaring the module in `main.rs`

**What Trevor typed in `main.rs`:**

```rust
pub mod helpers;
```

**Breaking it down:**

| Part | What it means |
|---|---|
| `pub` | This module is visible to code outside this file |
| `mod` | Declare a module |
| `helpers` | The module name — must match the filename `helpers.rs` exactly |
| `;` | No body here — the body is the file `helpers.rs` |

**What this does:** Tells Rust "there is a file called `helpers.rs` — include it as a module named `helpers`."

**What still does not work:** Even after this, Rust still says the function is private.

---

### Example 3 — Calling from a module: the path syntax

**What Trevor typed in `main.rs`:**

```rust
let my_result = helpers::get_full_name("Shane", "Jones");
```

**The `::` syntax explained:**

| What you type | What it means |
|---|---|
| `helpers` | The module — the file `helpers.rs` |
| `::` | "Inside" — navigate into the module |
| `get_full_name` | The function inside that module |

**This still fails** because `get_full_name` is private. Rust says: `function 'get_full_name' is private`.

---

### Example 4 — Making a function public

**What Trevor changed in `helpers.rs`:**

Before:
```rust
fn get_full_name(first: &str, last: &str) -> String {
    let full_name = format!("{0} {1}", first, last);
    return full_name;
}
```

After:
```rust
pub fn get_full_name(first: &str, last: &str) -> String {
    let full_name = format!("{0} {1}", first, last);
    return full_name;
}
```

Only change: added `pub` before `fn`.

**Result:** `helpers::get_full_name("Shane", "Jones")` now works. The program compiles and prints `Hello from Shane Jones`.

**The rule:**

| Without `pub` | `fn get_full_name(...)` | Private — only callable from inside `helpers.rs` |
|---|---|---|
| With `pub` | `pub fn get_full_name(...)` | Public — callable from `main.rs` and anywhere else |

---

### Example 5 — Child modules inside a parent module

**What Trevor typed in `helpers.rs`:**

```rust
pub mod name_helpers {
    pub fn get_full_name(first: &str, last: &str) -> String {
        let full_name = format!("{0} {1}", first, last);
        return full_name;
    }
}
```

**What changed:** `get_full_name` now lives inside a child module called `name_helpers`, which is itself inside `helpers`.

**New path in `main.rs`:**

```rust
let my_result = helpers::name_helpers::get_full_name("Shane", "Jones");
```

**Path breakdown:**

| Segment | What it points to |
|---|---|
| `helpers` | The `helpers.rs` file |
| `::name_helpers` | The child module declared inside `helpers.rs` |
| `::get_full_name` | The function inside that child module |

> **The point:** Each `::` goes one level deeper. The path reads like a file address — module, then child module, then function.

---

### Example 6 — What happens when the module name is wrong

**What Trevor showed:**

```rust
pub mod trevor_helpers;  // looking for trevor_helpers.rs — does not exist
```

**The error:**

```
error[E0583]: file not found for module `trevor_helpers`
note: to create the module `trevor_helpers`, create file `src/trevor_helpers.rs`
```

> **The point:** Rust tells you exactly what file it is looking for. The module name in `mod` must match the filename exactly.

---

## 7. Key Concepts Covered

### Private by default — this is intentional

Rust defaults to private for everything inside a module. This is not an oversight. It means you decide what is part of your module's public interface and what is internal implementation.

In Solana: your program may have many internal helper functions that clients never call directly. These stay private. Instruction handlers — the ones clients can call — are `pub fn`.

### The `pub mod name;` vs `pub mod name { ... }` distinction

| Form | What it does |
|---|---|
| `pub mod helpers;` | Body is in file `helpers.rs` — this is a **file-backed module** |
| `pub mod name_helpers { ... }` | Body is right here between `{` and `}` — this is an **inline module** |

Trevor uses both: `helpers.rs` is a file-backed module, and `name_helpers` is an inline child module inside `helpers.rs`.

### Module path is the address

`helpers::name_helpers::get_full_name` is an address. It says: go into `helpers`, then into `name_helpers`, then find `get_full_name`. Every `::` is one level deeper. Rust checks this path at compile time — if any part is wrong or private, you get an error.

---

## 8. Common Confusions

**"I declared the module but Rust still can't find my function."**
The `pub mod helpers;` declaration is not enough — you still need to use the full path `helpers::function_name()` when calling. Without the `helpers::` prefix, Rust looks in the current scope, not in the module.

**"I used the full path but Rust says the function is private."**
Add `pub` before `fn` in `helpers.rs`. The module being public (`pub mod`) does not automatically make its contents public.

**"The module is declared but I get 'file not found'."**
The name in `pub mod name;` must match the filename exactly. `pub mod helpers;` needs `helpers.rs` in `src/`. Check spelling and that the file is in the right folder.

**"What is the difference between `mod` and `pub mod`?"**
`mod helpers;` makes the module visible only within the current file. `pub mod helpers;` makes it visible to anyone who uses your crate. In most cases during development, use `pub mod`.

---

## 9. Q&A

*Watch the video, ask ChatGPT your questions, then paste the Q&A here and Claude will add it.*

---

## 10. Try This Before Moving On

**Exercise 1 — Move a function**
Create a Cargo project. Write a function in `main.rs`, then move it to a new file `math.rs`. Declare `pub mod math;` in `main.rs`. Make the function public. Call it from `main` with the full path.

**Exercise 2 — Trigger the private error**
Put a function in a module file without `pub`. Try to call it. Read the error. Add `pub` and confirm it compiles.

**Exercise 3 — Add a child module**
Inside your `math.rs`, create a child module `pub mod advanced { ... }` with a function inside it. Call it from `main.rs` using the full three-segment path.

---

## 11. Connections

- **Exercise page:** [Exercise →](./05-exercise.md)
- **Homework:** None — solo tutorial
- **Next lesson:** Lesson 4 — Full Module System (Let's Get Rusty). You will learn packages, crates, the `use` keyword, nested paths, and the glob operator — everything you need to navigate the Rust standard library and external crates.

---

## 12. On-Chain Connection

Here is how Anchor organises a program using the same module concepts from this lesson:

```rust
// lib.rs — the entry point (plays the role of main.rs)
// Declare instruction modules with pub mod
pub mod instructions;
pub mod state;
pub mod errors;

use anchor_lang::prelude::*;

// The program macro wraps the instruction functions
#[program]
pub mod my_program {
    use super::*;

    // Each instruction is a pub fn — private means clients can't call it
    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        instructions::initialize::handler(ctx)
        // ↑ path: instructions module → initialize sub-module → handler function
    }

    pub fn transfer(ctx: Context<Transfer>, amount: u64) -> Result<()> {
        instructions::transfer::handler(ctx, amount)
    }
}
```

```rust
// instructions/initialize.rs — a module file, just like helpers.rs
pub fn handler(ctx: Context<Initialize>) -> Result<()> {
    // actual instruction logic lives here
    Ok(())
}
```

| Lesson 3 concept | Where it appears in Anchor |
|---|---|
| `pub mod helpers;` | `pub mod instructions;` and `pub mod state;` in `lib.rs` |
| `helpers::get_full_name()` | `instructions::transfer::handler(ctx, amount)` |
| `pub fn` for visibility | Every instruction handler — must be `pub fn` |
| Private by default | Internal helpers inside modules stay private — only the handler is `pub` |
| Child modules | `instructions::initialize` — `initialize` is a child module of `instructions` |

---

## 13. Source

- **Recording:** https://www.youtube.com/watch?v=io7MSlvYyWg&t=1145s (modules section starts ~9:36)
- **Transcript:** pipeline/transcripts/rust-solana/Functions and Modules/Rust Functions and Modules.rtfd/TXT.rtf
- **Instructor:** Trevor Sullivan
- **Course:** Learning Rust for Solana
- **Lesson:** 3
