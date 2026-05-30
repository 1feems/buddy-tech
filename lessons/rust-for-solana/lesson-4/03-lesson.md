# Lesson — Lesson 4: Full Module System

---

## The Big Idea

Rust code lives in three layers: **packages** (what Cargo creates), **crates** (what Rust compiles), and **modules** (how code is organised inside a crate). Every piece of code you write sits somewhere in this hierarchy, and every function you call needs an address — a **path** — that tells Rust exactly where to find it.

This lesson is about understanding that hierarchy and the tools Rust gives you to navigate it: paths, privacy rules, the `use` keyword, and how files map to modules.

---

## Mental Model: A Building With Floors and Rooms

Imagine a building.

- The **package** is the property — the whole building.
- The **crate** is a floor. A binary crate runs (it has a front door — `fn main`). A library crate is reusable space other floors can call into.
- **Modules** are rooms on each floor. Rooms can contain other rooms.
- **Functions and structs** are items inside those rooms.

To reach something in the building, you need an address: *Floor → Room → Item*. In Rust, that looks like: `crate::module::submodule::function`.

Every door in this building is **locked by default**. You unlock a room with `pub mod`. You unlock an item inside with `pub fn` or `pub struct`. Both keys are needed. Unlocking a room does not automatically unlock everything inside it.

One exception: when you unlock an **enum** with `pub enum`, all its variants unlock automatically — enums would not be useful if you had to unlock each choice separately.

---

## Part 1 — What `cargo new` Actually Gives You

When you run `cargo new my_project`, Rust creates a **package** with one **binary crate**:

```
my_project/
├── Cargo.toml    ← package definition
└── src/
    └── main.rs   ← binary crate root
```

`main.rs` is the **crate root** — the starting point Rust compiles from.

When you run `cargo new my_project --lib`, you get a **library crate** instead:

```
my_project/
├── Cargo.toml
└── src/
    └── lib.rs    ← library crate root
```

Every Anchor program is a library crate. Its crate root is always `lib.rs`.

**Package rules to remember:**
- A package must have at least one crate
- A package can have at most one library crate
- A package can have any number of binary crates (extra ones go in `src/bin/`)

---

## Part 2 — The Module Tree

Modules form a tree structure, like a directory tree. You define them with the `mod` keyword.

```rust
mod front_of_house {
    mod hosting {
        fn add_to_waitlist() {}
        fn seat_at_table() {}
    }
    mod serving {
        fn take_order() {}
        fn serve_order() {}
        fn take_payment() {}
    }
}
```

The tree looks like this:

```
crate (the root — main.rs or lib.rs)
└── front_of_house
    ├── hosting
    │   ├── add_to_waitlist
    │   └── seat_at_table
    └── serving
        ├── take_order
        ├── serve_order
        └── take_payment
```

The crate root sits at the top. Every module you declare is a branch. Functions and other items are the leaves.

---

## Part 3 — Paths: The Address System

To call a function in a module, you give Rust its address.

**Absolute path** — always starts from the crate root:
```rust
crate::front_of_house::hosting::add_to_waitlist()
```

**Relative path** — starts from the current module:
```rust
front_of_house::hosting::add_to_waitlist()
```

`::` means "go inside." Reading `crate::front_of_house::hosting::add_to_waitlist()` out loud: "start at the crate root, go into front_of_house, go into hosting, call add_to_waitlist."

**`super::`** — moves one level up, like `../` in a file path:
```rust
mod back_of_house {
    fn fix_incorrect_order() {
        quick_order();           // sibling function — same module
        super::serve_order();    // function in the parent module
    }
    fn quick_order() {}
}

fn serve_order() {}
```

`super::serve_order()` says: "go up to my parent module, then find `serve_order`."

---

## Part 4 — Privacy: Everything Locked By Default

Rust locks all module contents by default. To open something:

```rust
// In main.rs or lib.rs:
pub mod front_of_house;

// In front_of_house.rs:
pub mod hosting {
    pub fn add_to_waitlist() {}   // BOTH pub needed
}
```

**Two locks, two keys.** Even if the module is public, items inside are still private unless you also mark them `pub`.

**Structs are different from enums:**

```rust
pub struct Breakfast {
    pub toast: String,         // pub field — accessible outside
    seasonal_fruit: String,    // private field — locked
}
```

A `pub struct` is visible, but its fields are private unless individually marked `pub`. If any field is private, external code cannot construct the struct directly — it must use a constructor function you provide.

```rust
pub enum Appetizer {
    Soup,    // automatically pub
    Salad,   // automatically pub
}
```

A `pub enum` makes all its variants public automatically. No need to mark each one.

---

## Part 5 — `use`: Shortening Paths

Long paths typed over and over are noisy. `use` brings a path into scope once, then you use the short version:

```rust
use crate::front_of_house::hosting;

fn eat_at_restaurant() {
    hosting::add_to_waitlist();   // short path — Rust knows where hosting is
}
```

**The idiomatic (standard) way:**
- For **functions**: bring the parent module into scope. Keep `hosting::` in the call — it signals the function lives elsewhere, not locally.
- For **structs and enums**: bring the full path. `use std::collections::HashMap;` then just write `HashMap`.

**`as` — rename on import:**
```rust
use std::fmt::Result;
use std::io::Result as IoResult;  // renamed to avoid conflict
```

**`pub use` — re-export:**
```rust
pub use crate::front_of_house::hosting;
```

This brings `hosting` into scope AND makes it available to external callers. External code can now call `hosting::add_to_waitlist()` through this file's public interface without knowing the internal path. Anchor uses this to expose instruction handlers in `lib.rs`.

---

## Part 6 — Nested Paths and the Glob Operator

**Nested paths** collapse multiple imports with a shared prefix into one line:

```rust
// Instead of:
use rand::Rng;
use rand::SeedableRng;
use rand::rand_os;

// Write:
use rand::{Rng, SeedableRng, rand_os};
```

Use `self` to include the module itself alongside a child:
```rust
use std::io::{self, Write};
// brings both io and io::Write into scope
```

**Glob operator** — import everything public from a path:
```rust
use std::io::*;
```

You see this constantly in Anchor programs:
```rust
use anchor_lang::prelude::*;
```

This one line imports `Account`, `Context`, `Program`, `Pubkey`, `Result`, and everything else the Anchor prelude exports. Without it, every Anchor file would need 10+ separate `use` lines.

Use the glob operator carefully — it can make it hard to trace where a name came from when reading code.

---

## Part 7 — Modules in Separate Files

When a module gets large, move it to its own file.

**Declaring a top-level module in its own file:**

`lib.rs`:
```rust
pub mod front_of_house;   // semicolon — body is in a file
```

`src/front_of_house.rs`:
```rust
pub mod hosting {
    pub fn add_to_waitlist() {}
}
```

The semicolon is the signal: *"the body is in a file with the same name."*

**Moving a child module to its own file:**

`src/front_of_house.rs`:
```rust
pub mod hosting;   // body is in a file inside the front_of_house/ directory
```

`src/front_of_house/hosting.rs`:
```rust
pub fn add_to_waitlist() {}
pub fn seat_at_table() {}
```

**The rule for child modules:** the file lives in a directory named after the parent module.

```
src/
├── lib.rs                      ← pub mod front_of_house;
├── front_of_house.rs           ← pub mod hosting;
└── front_of_house/
    └── hosting.rs              ← the hosting content
```

---

## How Anchor Uses All Of This

An Anchor program is a library crate. The crate root is `lib.rs`. Here is what a real Anchor `lib.rs` looks like:

```rust
use anchor_lang::prelude::*;    // glob import from external crate

declare_id!("...");

pub mod instructions;           // file-backed module — body in instructions.rs or instructions/
pub mod state;                  // file-backed module
pub mod errors;                 // file-backed module

#[program]
pub mod my_program {
    use super::*;               // super:: — brings parent scope in

    pub fn initialize(ctx: Context<Initialize>, amount: u64) -> Result<()> {
        instructions::initialize::handler(ctx, amount)  // absolute module path
    }

    pub fn transfer(ctx: Context<Transfer>, amount: u64) -> Result<()> {
        instructions::transfer::handler(ctx, amount)
    }
}
```

The folder:
```
src/
├── lib.rs
└── instructions/
    ├── initialize.rs     ← pub fn handler(...)
    └── transfer.rs       ← pub fn handler(...)
```

Every concept from this lesson is running here:
- `use anchor_lang::prelude::*` — glob operator
- `pub mod instructions;` — file-backed module
- `use super::*` — super relative path + glob
- `instructions::transfer::handler(...)` — module path call
- `pub fn handler` — public function in a module

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| `pub mod hosting` but `fn add_to_waitlist()` without `pub` | Compile error: function is private | Add `pub` to the function too |
| `pub struct` with no `pub` on fields | Fields are private — cannot construct struct directly outside the module | Add `pub` to individual fields you need to expose |
| Using relative path when code moves to a different module | Path breaks after refactor | Prefer absolute paths (`crate::...`) for stability |
| `mod front_of_house { }` with curly brackets but file exists | Rust ignores the file | Use semicolon: `mod front_of_house;` |
| Child module file in the wrong place | Compile error: file not found | Child module file must be inside a folder named after the parent |

---

## Solana Connection

| Lesson concept | Where it appears in Anchor |
|---|---|
| Library crate — `src/lib.rs` | Every Anchor program is a library crate. `lib.rs` is always the crate root |
| `pub mod instructions;` | Declares the instructions module, body in `instructions.rs` or `instructions/` |
| File-backed child modules | `instructions/transfer.rs`, `instructions/initialize.rs` — each instruction in its own file |
| `pub fn handler(...)` | Every instruction handler must be `pub` — it is the callable interface |
| `use anchor_lang::prelude::*` | Glob operator — imports the entire Anchor prelude in one line |
| `use super::*;` | In `#[program]` block — brings parent scope (including modules) into the block |
| `pub use` | Anchor uses re-exporting to surface types in its own prelude |
| Absolute paths in instruction dispatch | `instructions::transfer::handler(ctx, amount)` — full path to instruction function |

**Memory hook:** `lib.rs` is your crate root. `pub mod` opens a module door. `pub fn` opens a function door. `use` gives you a shortcut to the door so you don't need to walk the full hallway every time. `pub use` pins a sign on the shortcut so visitors from outside can use it too.
