# Synthesis — Lesson 4: Full Module System

> **Source:** Let's Get Rusty — "Rust's Module System Explained!" (https://www.youtube.com/watch?v=5RPXgDQrjio)
> **Purpose:** Everything the recording covered, written out clearly so you can review without rewatching.

---

## 1. The Big Picture

Rust code is organised in three layers:

```
Package
└── Crate(s)
    └── Modules
        └── Functions, Structs, Enums, Traits...
```

A **package** is what `cargo new` gives you. It contains one or more **crates**. A **crate** is the unit Rust actually compiles. A crate contains **modules**, which contain your functions, structs, and other items.

---

## 2. Binary Crate vs Library Crate

| Type | Entry file | What it produces | Has `fn main`? |
|---|---|---|---|
| Binary crate | `src/main.rs` | Executable program | Yes |
| Library crate | `src/lib.rs` | Reusable code | No |

- `cargo new my_project` → creates a binary crate (main.rs)
- `cargo new my_project --lib` → creates a library crate (lib.rs)
- A package can have **one library crate** and **any number of binary crates**
- Extra binary crates go in `src/bin/` — each file there becomes a separate binary

**The crate root** is the file Rust starts from: `main.rs` for binaries, `lib.rs` for libraries.

Every Anchor program is a library crate. `lib.rs` is always the crate root.

---

## 3. Defining Modules

You define modules using the `mod` keyword. Modules can contain other modules, creating a tree:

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

This looks like a folder structure:

```
crate
└── front_of_house
    ├── hosting
    │   ├── add_to_waitlist
    │   └── seat_at_table
    └── serving
        ├── take_order
        ├── serve_order
        └── take_payment
```

The crate root (`main.rs` or `lib.rs`) sits at the top — it is the implicit root module.

---

## 4. Paths — How To Address A Function

To call a function in a module, you need its **path** — the full address.

**Absolute path** — starts from the crate root, using the `crate` keyword:
```rust
crate::front_of_house::hosting::add_to_waitlist()
```

**Relative path** — starts from the current module:
```rust
front_of_house::hosting::add_to_waitlist()
```

Both work. The Rust convention is to prefer absolute paths when the item might move to a different module — absolute paths stay correct even when code is reorganised.

---

## 5. Privacy Rules — Everything Is Private By Default

| Item | Default visibility | How to make it public |
|---|---|---|
| Module | Private | `pub mod name` |
| Function | Private | `pub fn name` |
| Struct | Private | `pub struct name` |
| Struct field | Private (even on pub struct) | `pub field_name: Type` |
| Enum | Private | `pub enum name` |
| Enum variant | Public (once enum is pub) | No extra work needed |

**Key rule:** a child module cannot be reached from outside unless both the module AND the item inside it are marked `pub`.

```rust
pub mod hosting {
    pub fn add_to_waitlist() {}  // both must have pub
}
```

**Exception for enums:** making `pub enum Appetizer` automatically makes all its variants (`Soup`, `Salad`) public. You do not need `pub` on each variant.

**Why child sees parent:** a child module can always access items in its parent — privacy only blocks things going *up* from outside. This lets private helper functions in a parent be used inside child modules.

---

## 6. `super::` — Relative Path To The Parent

`super::` is like `../` in a file system — it goes up one level in the module tree.

```rust
fn serve_order() {}

mod back_of_house {
    fn fix_incorrect_order() {
        quick_order();           // same module — works
        super::serve_order();    // parent module — works with super::
    }
    fn quick_order() {}
}
```

`super::serve_order()` = "go up to my parent module, then find `serve_order`." This is useful when a child module needs to call a function defined one level up.

---

## 7. The `use` Keyword — Shortening Paths

Writing the full path every time gets long. `use` brings a path into scope so you only write the short version.

**Without `use`:**
```rust
fn eat_at_restaurant() {
    crate::front_of_house::hosting::add_to_waitlist();
    crate::front_of_house::hosting::add_to_waitlist();
}
```

**With `use`:**
```rust
use crate::front_of_house::hosting;

fn eat_at_restaurant() {
    hosting::add_to_waitlist();
    hosting::add_to_waitlist();
}
```

**Idiomatic Rust — what to bring into scope:**
- For **functions**: bring the parent module into scope (`use ... hosting;`), then call `hosting::function()`. This makes it clear the function is not local.
- For **structs and enums**: bring the full path into scope (`use std::collections::HashMap;`), then use `HashMap` directly.

---

## 8. `as` — Rename On Import

If two items have the same name, use `as` to give one a different name:

```rust
use std::fmt::Result;
use std::io::Result as IoResult;

fn function1() -> Result { ... }
fn function2() -> IoResult { ... }
```

`as IoResult` renames `std::io::Result` to `IoResult` in this file only.

---

## 9. `pub use` — Re-Exporting

`use` brings a path into scope for *this file*. `pub use` does that AND makes the path available to external code.

```rust
pub use crate::front_of_house::hosting;
```

Now external callers can reach `hosting::add_to_waitlist()` through this file's public interface — even though `hosting` is defined inside `front_of_house`. This is called **re-exporting**.

Anchor uses `pub use` in `lib.rs` to surface instruction handlers to clients without requiring callers to know the full internal path.

---

## 10. External Dependencies With `use`

`use` works the same way for external crates added to `Cargo.toml`:

```toml
[dependencies]
rand = "0.8.5"
```

```rust
use rand::Rng;

fn main() {
    let number = rand::thread_rng().gen_range(1..=100);
}
```

The standard library (`std`) is built in — you can `use` it without adding it to `Cargo.toml`.

---

## 11. Nested Paths — Multiple Imports, One Line

If several imports share a common prefix, combine them:

**Separate lines:**
```rust
use rand::Rng;
use rand::SeedableRng;
use rand::rand_os;
```

**Nested path — one line:**
```rust
use rand::{Rng, SeedableRng, rand_os};
```

Use `self` to include the module itself alongside child items:
```rust
use std::io::{self, Write};
// brings io and io::Write both into scope
```

---

## 12. The Glob Operator

`*` brings everything public from a module into scope:

```rust
use std::io::*;
```

Now every public item inside `std::io` is available without any prefix. Anchor uses this pattern:

```rust
use anchor_lang::prelude::*;
```

This brings in `Account`, `Context`, `Program`, `Pubkey`, `Result`, and everything else from the Anchor prelude in one line.

Use the glob operator carefully — it can make it hard to tell where a name came from.

---

## 13. Modules in Separate Files

When a module grows large, move it to its own file.

**Step 1 — top-level module in its own file:**

In `lib.rs`:
```rust
pub mod front_of_house;  // semicolon, not curly brackets
```

Create `src/front_of_house.rs` with the module contents:
```rust
pub mod hosting {
    pub fn add_to_waitlist() {}
}
```

The semicolon after `pub mod front_of_house` tells Rust: *"the body is in a file named `front_of_house.rs`."*

**Step 2 — child module in its own file:**

When `hosting` also gets large, move it too.

In `src/front_of_house.rs`:
```rust
pub mod hosting;  // semicolon
```

Create `src/front_of_house/hosting.rs` with the hosting contents:
```rust
pub fn add_to_waitlist() {}
pub fn seat_at_table() {}
```

**The rule:** a child module's file lives inside a directory named after the parent module.

```
src/
├── lib.rs                    ← declares pub mod front_of_house;
├── front_of_house.rs         ← declares pub mod hosting;
└── front_of_house/
    └── hosting.rs            ← the hosting module's actual content
```

This is the exact structure Anchor programs use:
```
src/
├── lib.rs                    ← declares pub mod instructions;
├── instructions.rs (or instructions/)
└── instructions/
    ├── transfer.rs
    └── initialize.rs
```

---

## What the Recording Covered

| Chapter | Topic | Time |
|---|---|---|
| Packages and Crates | package vs crate, binary vs library, crate root | 2:03 |
| Defining Modules | `mod` keyword, module tree, restaurant example | 4:43 |
| Paths | absolute (`crate::`) vs relative, calling functions | 7:51 |
| Module Privacy Rules | private by default, `pub`, struct fields, enum variants, `super::` | 8:29 |
| The Use Keyword | `use`, idiomatic imports, `as`, `pub use`, external crates | 13:25 |
| Nested Paths | `use rand::{Rng, SeedableRng}`, `use std::io::{self, Write}` | 17:46 |
| The Glob Operator | `use std::io::*`, `use anchor_lang::prelude::*` | 18:47 |
| Modules in Separate Files | semicolon vs curly brackets, child modules in subdirectories | 19:03 |
