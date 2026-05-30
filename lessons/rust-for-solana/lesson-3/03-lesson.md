# Lesson 3: Basic Modules

> **Course:** Learning Rust for Solana
> **Concept:** Modules let you move code into separate files so `main.rs` stays readable — and they enforce visibility rules that keep each file's internals private until you decide to share them
> **Builds on:** Lesson 2 — Functions (you need to know how to write functions before you can organise them into modules)

---

## What This Is

A **module** is a named container that holds functions and other code. Rust uses modules to split a program across multiple files — each file becomes its own module.

Instead of piling everything into `main.rs`, you move groups of related functions into a separate `.rs` file, tell Rust it exists, and call its functions using the path `module_name::function_name`. This is the same structure used in every Anchor program ever written.

---

## Why Practitioners Use It

When a project is small, one file is fine. When it grows, one file becomes a problem: functions from four different parts of the program share the same scroll area, nothing is grouped, and finding anything takes a search.

Rust's module system solves this by giving code a home. Instructions go in one module, account state in another, errors in a third. Anchor programs are built on this exact pattern — `lib.rs` declares the modules, each module holds the relevant functions.

**What goes wrong without modules:**
- `lib.rs` in an Anchor program becomes hundreds of lines with no organisation
- You cannot tell at a glance whether a function handles an instruction, validates state, or formats an error
- When two developers work on the same program, they constantly edit the same file and create merge conflicts
- Internal helpers become accidentally callable because there is no visibility boundary to enforce

---

## Mental Model

> **Think of it like:** Departments in a company.

Each department (module) has its own room (file) and its own work. When you need something from another department, you use the official channel — not just barge in and start using their tools. The door is locked by default. If a department wants to offer a service to others, it opens the door for specific things (marks them `pub`).

`helpers::get_full_name` is the official channel: go to the helpers department, ask for `get_full_name`. The department decides what it makes available. Everything not explicitly marked `pub` stays locked inside.

---

## The Concept

### Key Terms

| Term | What it means | When you use it |
|---|---|---|
| `mod` | Declares a module | Any time you create or reference a module |
| `pub mod helpers;` | Declare a module backed by the file `helpers.rs` | In `main.rs` or `lib.rs` when you want a separate file |
| `pub fn` | Make a function callable from outside its module | When other files need to use this function |
| Private by default | Everything inside a module is hidden unless `pub` | Default Rust behavior — you choose what is visible |
| `::` (double colon) | The separator in a module path | Every time you navigate into a module |
| Path | The full address of a function: `helpers::function_name` | When calling a function from another module |
| Child module | A module declared inside another module | When you want to group within a module further |
| Inline module | `pub mod name { ... }` — body is right here, not a file | For small sub-groups that do not need their own file |

---

### How It Works

**Step 1 — Create the file**

Create `helpers.rs` in the `src/` folder alongside `main.rs`. Move your function into it.

**Step 2 — Declare the module**

In `main.rs`, write:
```rust
pub mod helpers;
```
This tells Rust "there is a file called `helpers.rs` — treat it as a module named `helpers`."

**Step 3 — Make functions public**

In `helpers.rs`, change `fn` to `pub fn` for any function you want to call from outside.

**Step 4 — Call with a path**

In `main.rs`, call the function using the module path:
```rust
helpers::get_full_name("Shane", "Jones")
```

The `::` navigates into the module. Every level of nesting adds another `::`.

---

## The Syntax

```rust
// main.rs — declare the module and call a function from it
pub mod helpers;  // tells Rust: look for helpers.rs, include it as module 'helpers'

fn main() {
    // call a function from the helpers module using the path helpers::function_name
    let my_result = helpers::get_full_name("Shane", "Jones");
    println!("Hello from {}", my_result);
}
```

```rust
// helpers.rs — the module file
// Without 'pub', get_full_name is private — only callable inside this file
// With 'pub', it becomes callable from main.rs
pub fn get_full_name(first: &str, last: &str) -> String {
    let full_name = format!("{0} {1}", first, last);
    return full_name;
}

// A child module inside the parent module helpers
pub mod name_helpers {
    pub fn get_full_name(first: &str, last: &str) -> String {
        return format!("{} {}", first, last);
    }
}
```

```rust
// main.rs — calling the child module function uses a longer path
let result = helpers::name_helpers::get_full_name("Shane", "Jones");
//                   ↑ parent module    ↑ child module  ↑ function
```

**What each part means:**

| Part | What it does | Required or optional |
|---|---|---|
| `pub mod helpers;` | Declares a module backed by `helpers.rs` | Required — Rust won't see the file without it |
| `pub fn` | Makes the function visible from outside the module | Required if you want to call it from another file |
| `helpers::` | Module path prefix — navigate into the helpers module | Required — Rust looks in the current scope without it |
| `name_helpers::` | Child module path segment | Required when function is inside a child module |

---

## Practical Use Cases

| Use Case | What it looks like | Why modules are needed here |
|---|---|---|
| Anchor program — separate instructions from state | `pub mod instructions;` and `pub mod state;` in `lib.rs` | Keeps account types separate from instruction logic |
| Token program — group validation helpers | `pub mod validation;` with `pub fn check_balance(...)` | Called from multiple instructions; private helpers stay hidden |
| NFT program — separate metadata logic | `instructions::metadata::handler(ctx)` | Nested path reaches the specific instruction handler |
| Any program — keep internal helpers private | `fn compute_fee(...)` without `pub` in the module | Clients cannot call it; other functions in the module can |
| DeFi program — separate math utilities | `pub mod math;` with `pub fn safe_divide(...)` | Math functions reused across instruction handlers without polluting `lib.rs` |

---

## Real Example

Here is how an Anchor program organises itself using the same module concepts from this lesson:

```rust
// lib.rs (Anchor's entry point — same role as main.rs)
use anchor_lang::prelude::*;

// Declare the module files, same syntax as Trevor's 'pub mod helpers;'
pub mod instructions;
pub mod state;
pub mod errors;

declare_id!("...");

// The program block — each instruction calls a handler in a module
#[program]
pub mod payment_program {
    use super::*;

    // pub fn — must be public so clients can call this instruction
    pub fn record_payment(ctx: Context<RecordPayment>, amount: u64) -> Result<()> {
        // path: instructions module → record_payment sub-module → handler function
        instructions::record_payment::handler(ctx, amount)
    }
}
```

```rust
// instructions/record_payment.rs — a module file, same as helpers.rs
use anchor_lang::prelude::*;

// pub fn — accessible from lib.rs via the path instructions::record_payment::handler
pub fn handler(ctx: Context<RecordPayment>, amount: u64) -> Result<()> {
    let account = &mut ctx.accounts.payment_account;
    account.amount  = amount;
    account.is_paid = true;
    Ok(())
}

// private helper — only callable from inside this file
fn validate_amount(amount: u64) -> bool {
    amount > 0
}
```

> **Note:** The `#[program]` macro and `Context<T>` are Anchor-specific — you will learn them in Lesson 17. The pattern of `pub mod`, `pub fn`, and module paths is identical to what Trevor showed.

---

## Common Practitioner Mistakes

| Mistake | What goes wrong | How to avoid it |
|---|---|---|
| Declaring `pub mod helpers;` but forgetting the `pub` on the function | Rust says the function is private — compile error | Always add `pub fn` in the module file for functions that need to be called from outside |
| Module name in `mod` does not match the filename | "file not found for module" error | The name in `pub mod name;` must match the `.rs` filename exactly — `pub mod helpers;` needs `helpers.rs` |
| Calling `get_full_name()` without the module prefix | "cannot find function in this scope" — Rust looks in the current scope, not the module | Always use the full path: `helpers::get_full_name()` |
| Making a child module private when external code needs it | Functions inside it are also unreachable even if they have `pub fn` | Mark the child module itself as `pub mod`, not just the functions inside |
| Forgetting to add `use` in Anchor programs (more advanced) | Long paths everywhere — verbose and repetitive | In Anchor, `use super::*;` and `use crate::...;` bring items into scope — covered in Lesson 4 |

---

## When NOT to Use This

- **Don't create a module for a single small function.** If it is not going to grow, inline it. Module files pay off when they hold multiple related functions.
- **Don't put private helpers in `main.rs` as a workaround.** Private helpers belong in the module they support, marked private (no `pub`). This is intentional design, not a problem to work around.
- **Don't nest child modules more than two levels deep for beginners.** `parent::child::function` is readable. `parent::child::grandchild::function` is usually a sign the project needs to be restructured. Learn the basics first.

---

## Connection Forward

- **Next lesson:** Lesson 4 — Full Module System (Let's Get Rusty). You will learn packages, crates, the `use` keyword (which eliminates long paths), nested path imports, and the glob operator. That lesson covers the full Rust module system at depth.
- **In Solana:** Anchor programs are multi-module by design. Understanding `pub mod`, `pub fn`, and module paths is the prerequisite for reading and writing real Anchor code confidently.

---

## 3 Things to Remember

1. `pub mod helpers;` in `main.rs` is the declaration — it tells Rust to look for `helpers.rs`
2. Functions in a module are private by default — add `pub fn` to make them callable from outside
3. Call module functions with the full path: `helpers::function_name()` — without the prefix, Rust looks in the wrong place
