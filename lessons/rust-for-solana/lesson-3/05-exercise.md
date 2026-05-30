# Exercise — Lesson 3: Basic Modules

> **What you are practicing:** Moving a function into a separate file and calling it using a module path
> **Estimated time:** 25–35 minutes
> **Where to code:** Terminal + VS Code (this lesson requires multiple files — Playground only supports one file)

---

## What You Are Building

You will create a small Rust project with two files: `main.rs` and a helper file called `math.rs`. You will write a function in `math.rs`, declare it as a module in `main.rs`, and call it using the module path `math::add_lamports(...)`. This is the same structure Anchor uses when it declares `pub mod instructions;` in `lib.rs`.

---

## Before You Start

- [ ] Read the lesson page for Lesson 3
- [ ] Read the study guide for Lesson 3
- [ ] Have VS Code installed so you can edit files without using the terminal editor
- [ ] Have Rust installed (`rustc --version` should print a version number)

---

## Setup: Create the Project

You only need to do this once.

**In your Terminal, run:**
```text
cargo new module_practice
cd module_practice
```

**Then open the project in VS Code:**
```text
code .
```

You should see a folder called `src` with one file inside: `main.rs`.

The `src/` folder is where all your Rust code lives. You will work in this folder for every step.

---

## Steps

### Step 1: Look at what Cargo gave you

Open `src/main.rs` in VS Code. It contains:

```rust
fn main() {
    println!("Hello, world!");
}
```

Back in the Terminal, run:
```text
cargo run
```

You should see:
```text
Hello, world!
```

**Why this step exists:**
Before touching the module system, confirm the project compiles and runs. If something is already broken, you will know before adding more complexity.

---

### Step 2: Create the helper file and write a function in it

In VS Code, right-click the `src/` folder and choose **New File**. Name it `math.rs`.

Paste this into `math.rs` and save:

```rust
pub fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}
```

**What this means:**
- `pub fn` — `pub` makes the function visible to other files. Without it, only code inside `math.rs` can call this function.
- `add_lamports` — the function name. You chose this.
- `balance: u64, amount: u64` — two parameters, both `u64` (whole numbers, no negatives).
- `-> u64` — this function gives back a `u64` when called.
- `return balance + amount;` — adds the two numbers and sends the result back.

**Why this step exists:**
The function needs to exist before `main.rs` can use it. Writing it first, then declaring the module in `main.rs`, follows the same order Anchor programs are built.

---

### Step 3: Declare the module in `main.rs`

Replace everything in `main.rs` with this:

```rust
pub mod math;

fn main() {
    let new_balance = math::add_lamports(1_000_000, 500_000);
    println!("New balance: {} lamports", new_balance);
}
```

Save the file.

**What this means:**
- `pub mod math;` — tells Rust "there is a file called `math.rs` in the same folder — include it as a module named `math`." The name after `mod` must match the filename exactly (no `.rs`).
- `math::add_lamports(...)` — the path to the function: go into the `math` module, find `add_lamports`. The `::` reads as "inside."
- `1_000_000` — Rust lets you use `_` in numbers to make them easier to read. This is one million.

**Why this step exists:**
Rust does not automatically find files in your project. The `pub mod math;` declaration is the explicit announcement — "this file is part of my program." Without it, `math::add_lamports` would fail to compile.

In Terminal, run:
```text
cargo run
```

You should see:
```text
New balance: 1500000 lamports
```

---

### Step 4: See what "private by default" looks like

In `math.rs`, remove the `pub` from the function — change it to just `fn`:

```rust
fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}
```

Save. In Terminal, run:
```text
cargo run
```

**What you should see:**
```text
error[E0603]: function `add_lamports` is private
```

**What this means:**
- Functions inside a module are private to that module by default. Without `pub`, `main.rs` cannot see `add_lamports` even though the module is declared.
- Rust is enforcing the rule: you must choose what is visible from outside.

**Why this step exists:**
Seeing the error makes the "private by default" rule concrete. In Anchor programs, every instruction handler needs `pub fn` — if you write just `fn`, clients cannot call your instruction.

Now add `pub` back: `pub fn add_lamports(...)`. Run `cargo run` to confirm it works again.

---

### Step 5: Add a child module

In `math.rs`, add a child module below the `add_lamports` function:

```rust
pub fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}

pub mod fees {
    pub fn compute_fee(amount: u64) -> u64 {
        return amount / 100;  // 1% fee
    }
}
```

Save.

Now update `main.rs` to call the child module function:

```rust
pub mod math;

fn main() {
    let new_balance = math::add_lamports(1_000_000, 500_000);
    let fee = math::fees::compute_fee(1_000_000);

    println!("New balance: {} lamports", new_balance);
    println!("Fee: {} lamports", fee);
}
```

Save. Run:
```text
cargo run
```

**What this means:**
- `pub mod fees { ... }` — a child module declared inline inside `math.rs`. No extra file needed.
- `pub fn compute_fee(...)` — the function inside the child module. Must also be `pub` to be visible.
- `math::fees::compute_fee(1_000_000)` — three segments: `math` (the file), `fees` (the child module), `compute_fee` (the function).

**Why this step exists:**
Child modules let you group within a module. In an Anchor program, `instructions` is the parent module and each instruction (like `transfer`, `initialize`) is a child. The path grows: `instructions::transfer::handler(ctx, amount)`.

---

## How Rust Sees Your Project

After Step 5, your project looks like this:

```
src/
├── main.rs        ← declares `pub mod math;`
└── math.rs        ← the math module — contains `add_lamports` and child module `fees`
```

When Rust compiles your project:

1. It starts with `main.rs`
2. It sees `pub mod math;` — goes and finds `math.rs`
3. It sees `pub mod fees { ... }` inside `math.rs` — registers it as a child module
4. When `main.rs` calls `math::fees::compute_fee(...)`, Rust follows the path: `math` file → `fees` child module → `compute_fee` function

---

## What You Should See

After Step 5, the output should be:

```text
New balance: 1500000 lamports
Fee: 10000 lamports
```

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| `pub mod math;` declared but no `math.rs` file | Error: "file not found for module `math`" | Create `src/math.rs` — the name must match the module declaration |
| Function written as `fn` without `pub` | Error: "function `add_lamports` is private" | Add `pub` before `fn` in `math.rs` |
| Calling `add_lamports(...)` without `math::` prefix | Error: "cannot find function `add_lamports` in this scope" | Always use the full path: `math::add_lamports(...)` |
| Forgetting `pub` on the child module | Error: module `fees` is private | Change `mod fees` to `pub mod fees` |
| Function inside child module written without `pub` | Error: function is private | Add `pub fn` inside the child module body |

---

## Stretch Challenge

This is optional. Try it when you feel confident with the steps above.

Add a private helper function to `math.rs` — write it without `pub`. Try to call it from `main.rs` and read the error. Then call it from inside another function in `math.rs` (within the same file). Notice that the private function works inside the same file but is blocked from outside.

---

## Solana Connection

In Anchor, `lib.rs` plays the role of `main.rs`. It declares all the program's modules with `pub mod`:

```rust
pub mod instructions;  // same as pub mod math; in this exercise
pub mod state;
pub mod errors;
```

Every instruction handler in `instructions/` is a `pub fn` — exactly like your `pub fn add_lamports`. Without `pub`, clients cannot invoke the instruction. The private helper functions inside instruction files (validation, fee calculation) stay private — just like a function without `pub` in your `math.rs`.
