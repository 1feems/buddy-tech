# Exercise — Lesson 4: Full Module System

> **What you are practicing:** Using `use` to shorten paths, reading absolute vs relative paths, understanding `pub` requirements for modules and items, and moving a module to a separate file
> **Estimated time:** 30–40 minutes
> **Where to code:** Terminal + VS Code (this exercise uses multiple files)

---

## What You Are Building

You will build a small library crate called `wallet_service`. It will have a module called `accounts`, which holds a public function and a private helper. You will practice writing module paths, using `use` to shorten them, and moving the module to its own file — the same pattern Anchor uses for instruction modules.

---

## Before You Start

- [ ] Read the lesson page for Lesson 4
- [ ] Read the study guide for Lesson 4
- [ ] Have VS Code installed — open files in VS Code, not in the terminal
- [ ] Have Rust installed (`rustc --version` should print a version number)

---

## Setup: Create the Project

**In your Terminal, run:**
```text
cargo new wallet_service --lib
cd wallet_service
```

**Then open the project in VS Code:**
```text
code .
```

You will see a `src/` folder with one file: `lib.rs`.

This is a **library crate** — it starts from `lib.rs`, not `main.rs`. No `fn main` here. This is exactly how Anchor programs are structured.

---

## Steps

### Step 1: Look at what Cargo gave you

Open `src/lib.rs` in VS Code. It contains a test module:

```rust
pub fn add(left: u64, right: u64) -> u64 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn it_works() {
        let result = add(2, 2);
        assert_eq!(result, 4);
    }
}
```

In Terminal, run:
```text
cargo test
```

You should see something like:
```text
test tests::it_works ... ok
```

**What to notice:**
- `use super::*;` — this is `super::` in action. The `tests` module uses `super::` to reach into its parent module (`lib.rs`) and import everything. You can call `add()` inside the test because of this line.

**Why this step exists:**
Confirm the project compiles before adding complexity.

---

### Step 2: Delete the starter code and add your own

Replace everything in `lib.rs` with this:

```rust
pub mod accounts;
```

Save the file.

**What this means:**
- `pub mod accounts;` — declares a module called `accounts`. The semicolon tells Rust the body is in a file named `accounts.rs`.

In Terminal, run:
```text
cargo build
```

You should see an error:
```text
error[E0583]: file not found for module `accounts`
```

**Why this step exists:**
You declared the module but have not created the file yet. This error is exactly what Rust shows when `mod name;` has no matching file. Remember this — it is a common mistake.

---

### Step 3: Create the `accounts.rs` file

In VS Code, right-click the `src/` folder and choose **New File**. Name it `accounts.rs`.

Paste this into `accounts.rs` and save:

```rust
pub fn get_balance(wallet_address: &str) -> u64 {
    let _ = wallet_address;  // placeholder — in a real program this would do a lookup
    1_000_000
}

fn log_lookup(address: &str) {
    let _ = address;  // private helper — only usable inside accounts.rs
}
```

**What this means:**
- `pub fn get_balance` — public function. Any file that imports `accounts` can call this.
- `fn log_lookup` — private. Only code inside `accounts.rs` can use it. This is the "private helper" pattern.

In Terminal, run:
```text
cargo build
```

It should compile without errors.

**Why this step exists:**
You now have the module structure: `lib.rs` declares `accounts`, `accounts.rs` holds the functions. This is identical to how `lib.rs` declares `pub mod instructions;` in an Anchor program.

---

### Step 4: Call the module function from a test

Replace everything in `lib.rs` with this:

```rust
pub mod accounts;

#[cfg(test)]
mod tests {
    use super::accounts;

    #[test]
    fn test_get_balance() {
        let balance = accounts::get_balance("abc123");
        println!("Balance: {}", balance);
        assert_eq!(balance, 1_000_000);
    }
}
```

Save. In Terminal, run:
```text
cargo test -- --nocapture
```

You should see:
```text
Balance: 1000000
test tests::test_get_balance ... ok
```

**What this means:**
- `use super::accounts;` — brings the `accounts` module into scope. `super::` goes up to `lib.rs` (the parent module), then finds `accounts`.
- `accounts::get_balance("abc123")` — the full path to the function: module name, then `::`, then function name.

**Why this step exists:**
This is the exact pattern Anchor uses. In `#[program]` blocks, `use super::*;` brings the declared modules into scope. Then instructions call `instructions::transfer::handler(ctx, amount)` — module path to the function.

---

### Step 5: Try to call the private function

Inside the test in `lib.rs`, add this line inside `test_get_balance`:

```rust
accounts::log_lookup("abc123");
```

Save. Run:
```text
cargo build
```

**What you should see:**
```text
error[E0603]: function `log_lookup` is private
```

**What this means:**
`log_lookup` is private to `accounts.rs`. Even though you can reach `accounts`, the function inside does not have `pub` so it is blocked from outside.

Remove the line you added. Run `cargo build` again to confirm it works.

**Why this step exists:**
Seeing the error makes "private by default" concrete. In Anchor, private helpers inside an instruction file stay hidden from clients. Only `pub fn handler(...)` is callable.

---

### Step 6: Use `use` to shorten the path

Update the test in `lib.rs`:

```rust
#[cfg(test)]
mod tests {
    use super::accounts;
    use super::accounts::get_balance;

    #[test]
    fn test_get_balance() {
        let balance = get_balance("abc123");   // no module prefix needed
        println!("Balance: {}", balance);
        assert_eq!(balance, 1_000_000);
    }
}
```

Save. Run:
```text
cargo test -- --nocapture
```

**What this means:**
- `use super::accounts::get_balance;` — brings `get_balance` directly into scope. You can now call it without the `accounts::` prefix.

**Idiomatic note:** The Rust convention for functions is to import the parent module (`use super::accounts;`) and keep `accounts::get_balance()` at the call site — this signals the function is not local. Importing the function directly (`get_balance`) is valid but hides where it comes from. Both compile.

---

### Step 7: Add a child module

Open `accounts.rs` and add a child module at the bottom:

```rust
pub fn get_balance(wallet_address: &str) -> u64 {
    let _ = wallet_address;
    1_000_000
}

fn log_lookup(address: &str) {
    let _ = address;
}

pub mod validation {
    pub fn is_valid_address(address: &str) -> bool {
        return address.len() == 44;  // Solana addresses are 44 base58 characters
    }
}
```

Save.

Now update the test in `lib.rs`:

```rust
#[cfg(test)]
mod tests {
    use super::accounts;

    #[test]
    fn test_get_balance() {
        let balance = accounts::get_balance("abc123");
        assert_eq!(balance, 1_000_000);
    }

    #[test]
    fn test_address_validation() {
        let valid = accounts::validation::is_valid_address("abc123");
        println!("Is valid: {}", valid);
        assert_eq!(valid, false);  // "abc123" is only 6 characters, not 44
    }
}
```

Save. Run:
```text
cargo test -- --nocapture
```

You should see both tests pass.

**What this means:**
- `pub mod validation { ... }` — an inline child module inside `accounts.rs`
- `accounts::validation::is_valid_address(...)` — three segments: the file module, the child module, the function

**Why this step exists:**
This is the nested module path pattern. In Anchor, the `instructions` module might contain sub-modules for each instruction. The call path grows: `instructions::transfer::handler(ctx, amount)`.

---

## What Your Project Looks Like

After Step 7:

```
wallet_service/
├── Cargo.toml
└── src/
    ├── lib.rs         ← declares pub mod accounts; + test module
    └── accounts.rs    ← get_balance (pub), log_lookup (private), validation child module
```

When Rust compiles this:
1. Starts at `lib.rs` (the crate root)
2. Sees `pub mod accounts;` — finds `accounts.rs`
3. Sees `pub mod validation { ... }` inside `accounts.rs` — registers it as a child module
4. When the test calls `accounts::validation::is_valid_address(...)`, Rust follows the path:
   - `accounts` → the `accounts.rs` file
   - `::validation` → the child module inside accounts.rs
   - `::is_valid_address(...)` → the function inside validation

---

## What You Should See

After Step 7:

```text
running 2 tests
Is valid: false
test tests::test_address_validation ... ok
test tests::test_get_balance ... ok
```

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| `pub mod accounts;` declared but no `accounts.rs` | Error: "file not found for module `accounts`" | Create `src/accounts.rs` |
| `fn get_balance` without `pub` in `accounts.rs` | Error: "function is private" | Add `pub fn get_balance` |
| Calling `log_lookup` from outside `accounts.rs` | Error: "function is private" | Private by design — only callable inside `accounts.rs` |
| Forgetting `pub` on the child module `validation` | Error: "module is private" | Change `mod validation` to `pub mod validation` |
| Forgetting `pub fn` inside child module | Error: "function is private" | Add `pub` before `fn is_valid_address` |
| `use super::accounts` missing from test module | Error: "cannot find value `accounts` in this scope" | Add `use super::accounts;` at top of test module |

---

## Stretch Challenge

Optional — try when confident with the steps above.

1. Move the `validation` module to its own file. Create `src/accounts/validation.rs`, put the function there, and change the declaration in `accounts.rs` to `pub mod validation;` with a semicolon. Run `cargo test` to confirm everything still works.

2. After doing that, look at your folder structure. It will be:
   ```
   src/
   ├── lib.rs
   ├── accounts.rs              ← declares pub mod validation;
   └── accounts/
       └── validation.rs        ← the validation module's content
   ```
   This is the exact same pattern as a real Anchor `src/instructions/transfer.rs`.

---

## Solana Connection

An Anchor program's `lib.rs` is almost identical to what you built:

```rust
use anchor_lang::prelude::*;    // glob import from external crate

declare_id!("...");

pub mod instructions;           // same as your pub mod accounts;
pub mod state;
pub mod errors;

#[program]
pub mod my_program {
    use super::*;               // super:: + glob — brings everything from lib.rs into scope

    pub fn initialize(ctx: Context<Initialize>, amount: u64) -> Result<()> {
        instructions::initialize::handler(ctx, amount)   // module path call
    }
}
```

Your `get_balance` is like Anchor's `handler`. Your private `log_lookup` is like an Anchor internal validation helper. Your `validation` child module is like Anchor's sub-instruction structure. The only difference is scale — Anchor programs have more modules, more functions, and more files. The pattern is identical.
