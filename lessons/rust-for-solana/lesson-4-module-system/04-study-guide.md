# Study Guide — Lesson 4: Full Module System

> Use this after watching the recording, reading the synthesis, and reviewing the lesson page.
> Goal: remember the lesson, understand confusing parts, and practice the core skills.

---

## 1. Lesson Recap

- A **package** is what `cargo new` creates — it holds one or more crates
- A **binary crate** starts from `src/main.rs` and produces a runnable program
- A **library crate** starts from `src/lib.rs` and produces reusable code — no `fn main`
- Every Anchor program is a library crate with `lib.rs` as the crate root
- Modules form a tree; the crate root sits at the top
- **Absolute path**: `crate::module::submodule::function` — starts from the crate root
- **Relative path**: `module::submodule::function` — starts from where you are now
- **`super::`** — go up one level in the module tree
- Everything is private by default — `pub mod` opens the module door, `pub fn` opens the function door; both are needed
- `pub struct` with private fields: fields stay private unless marked `pub` individually
- `pub enum` makes all variants public automatically
- `use` brings a path into scope to avoid repeating the full address
- `pub use` brings into scope AND re-exports so external code can use it
- `as` renames an import: `use std::io::Result as IoResult`
- Nested paths: `use rand::{Rng, SeedableRng}` — one line for multiple imports
- Glob operator: `use std::io::*` — bring all public items into scope
- `mod name;` (semicolon) — body is in a file named `name.rs`
- `mod name { }` (curly brackets) — body is right here, inline
- Child module files live in a folder named after the parent module

---

## 2. Terms To Know

| Term | What it means | When you would use it | Why it matters |
|---|---|---|---|
| Package | The whole project — what `cargo new` creates | Always | The container for everything |
| Crate | A compilation unit — binary or library | Understanding project structure | The unit Rust actually compiles |
| Binary crate | Built from `main.rs` — produces an executable | Regular programs | Has `fn main` as entry point |
| Library crate | Built from `lib.rs` — no `fn main` | Reusable code, Anchor programs | Every Anchor program is one |
| Crate root | The starting file for compilation | Understanding paths | Absolute paths start here |
| `crate::` | Start an absolute path at the crate root | When calling across modules | Always correct, even if code moves |
| `super::` | Go up one module level | Calling parent module functions | Like `../` in a file path |
| `use` | Bring a path into scope | Shortening long paths | Avoids repeating full address every call |
| `pub use` | Bring into scope + re-export | Making internal paths public externally | Anchor uses this for its prelude |
| `as` | Rename an import | When two imports share a name | Prevents naming conflicts |
| Nested path | `use x::{a, b, c}` | Multiple imports from one parent | Keeps import section tidy |
| Glob `*` | Import everything public from a path | `use anchor_lang::prelude::*` | One line for everything |
| `mod name;` (semicolon) | Module body is in a file | File-backed modules | Tells Rust where to find the code |
| `mod name { }` (curly brackets) | Module body is inline | Small inline modules | Body is right here |

---

## 3. Big Idea

Rust uses a filing system with three levels: package → crate → module. Every item (function, struct, enum) lives at a specific address in that system. The address is the **path**.

To reach an item, you need:
1. The right path — absolute (`crate::`) or relative
2. The right keys — `pub mod` on the module, `pub` on the item

`use` gives you a shortcut so you don't walk the full path every time. `pub use` pins the shortcut on the front door for visitors.

**Memory hook:**
- `crate::` = "start at the front door"
- `super::` = "go up one floor"
- `use` = "save this address as a shortcut"
- `pub use` = "make my shortcut available to everyone"
- `mod name;` = "the room is in another building — same name"
- `mod name { }` = "the room is right here"

---

## 4. Key Concepts

| Concept | Plain-English explanation | Example | Remember |
|---|---|---|---|
| Binary vs library crate | Binary runs; library is reused | `main.rs` vs `lib.rs` | Anchor = library |
| Module tree | Modules nested like folders | `crate → front_of_house → hosting` | Follows a tree shape |
| Absolute path | Address from crate root | `crate::hosting::add_to_waitlist()` | Survives refactoring |
| Relative path | Address from current location | `hosting::add_to_waitlist()` | Shorter, but tied to where you are |
| `super::` | Parent module shortcut | `super::serve_order()` | Go up one level |
| Private by default | All items locked unless `pub` | `fn` is private; `pub fn` is open | Two locks: module + item |
| Struct fields | Private even on `pub struct` | `pub toast: String` | Must mark each field |
| Enum variants | All public when enum is `pub` | `pub enum Appetizer { Soup, Salad }` | One `pub` opens all variants |
| `use` | Shortcut into scope | `use crate::hosting;` | Reduces repetition |
| `pub use` | Shortcut + re-export | `pub use crate::hosting;` | External code gets access |
| Glob `*` | Import everything public | `use anchor_lang::prelude::*` | Common in Anchor |
| `mod name;` | File-backed module | `pub mod instructions;` in lib.rs | Body in `instructions.rs` |
| Child file location | Inside parent folder | `instructions/transfer.rs` | Folder = parent module name |

---

## 5. How To Choose

| If you need... | Use... | Why |
|---|---|---|
| A running program | Binary crate — `src/main.rs` | Has `fn main` |
| Reusable library or Anchor program | Library crate — `src/lib.rs` | No `fn main`, reusable |
| Path that won't break when code moves | Absolute path `crate::...` | Always starts from root |
| Path to parent module's items | `super::` | Relative upward path |
| Shorter call site for a function | `use parent_module;` then `parent_module::fn()` | Idiomatic for functions |
| Shorter call site for a struct | `use full::path::StructName;` then `StructName` | Idiomatic for types |
| Two imports with same name | `as` alias | `use std::io::Result as IoResult` |
| External code to access an internal path | `pub use` | Re-export |
| Multiple imports from one parent | Nested path `use x::{a, b}` | Fewer lines |
| Everything from a module | Glob `use x::*` | Quick, but hides origins |
| Move a module to its own file | `mod name;` in parent + `name.rs` file | File-backed module |
| Move a child module to its own file | `mod name;` in parent file + `parent/name.rs` | Child in parent folder |

---

## 6. Common Confusions

| Confusion | Clear answer | Quick example |
|---|---|---|
| I made `pub mod hosting` but still get "function is private" | Two locks needed: `pub mod` opens the room, `pub fn` opens the item inside | Add `pub fn add_to_waitlist` inside |
| I made `pub struct` but can't read the field | Struct fields are private by default even on `pub struct` | Add `pub` to the field: `pub toast: String` |
| What is the difference between `mod name;` and `mod name { }` ? | Semicolon = body in file. Curly brackets = body right here | `pub mod hosting;` (file) vs `pub mod hosting { ... }` (inline) |
| How is `use` different from `pub use` ? | `use` is private — only this file. `pub use` = this file + external callers | `pub use` re-exports |
| When should I use absolute vs relative path? | Absolute is safer across refactors. Relative is shorter but breaks if code moves | Anchor uses absolute in lib.rs |
| Why does `pub enum` not need `pub` on each variant? | An enum with private variants would be useless — Rust makes them all public automatically | One `pub` is enough |
| Where does a child module's file go? | In a folder named after the parent module | `front_of_house/hosting.rs` |

---

## 7. Beginner Traps

| Trap | What goes wrong | How to avoid it |
|---|---|---|
| `pub mod` but no `pub` on item inside | Item is still private — compile error | Always mark both: `pub mod` + `pub fn` |
| `pub struct` but no `pub` on fields | Fields are private — cannot read or set them from outside | Mark individual fields with `pub` |
| Using relative path in deeply nested code | Path breaks when you move the code | Use absolute `crate::` paths |
| `mod name { }` with curly brackets when you want a file | Rust uses the inline body and ignores any file | Use `mod name;` with semicolon |
| Child module file in wrong directory | Compile error: file not found | Put child file inside parent-named folder |
| `use` without `pub use` and wondering why external callers can't see it | `use` is local only | Add `pub` if external callers need access |
| Glob `*` everywhere | Hard to tell where names come from | Use glob sparingly; idiomatic only in preludes |

---

## 8. Compiler Errors As Clues

| Error | What it means | What to check |
|---|---|---|
| `function is private` | The function exists but is not `pub` | Add `pub fn` inside the module |
| `module is private` | The module is declared but not `pub` | Add `pub mod` in the parent |
| `field is private` | The struct field is not marked `pub` | Add `pub` to the field inside the struct |
| `file not found for module` | `mod name;` declared but `name.rs` does not exist | Create the file in the right location |
| `unresolved import` | `use` path doesn't lead anywhere | Check spelling and that modules are declared |
| `cannot find function in this scope` | Function exists but path is wrong or `use` is missing | Add the module prefix or a `use` statement |

---

## 9. Practice

### Practice 1 — Read the Path

**Prompt:** What does this call do?

```rust
crate::instructions::transfer::handler(ctx, amount)
```

**Check:**
- `crate` — start at the crate root (lib.rs)
- `::instructions` — go into the `instructions` module
- `::transfer` — go into the `transfer` sub-module
- `::handler(ctx, amount)` — call the `handler` function with two arguments

### Practice 2 — Spot the Missing `pub`

**Prompt:** What is wrong?

```rust
// lib.rs
mod instructions;

// instructions.rs
pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
    Ok(())
}
```

**Check:**
`mod instructions;` should be `pub mod instructions;`. Without `pub`, the instructions module is private — external callers cannot reach it.

### Practice 3 — File vs Inline Module

**Prompt:** What is the difference between these two?

```rust
pub mod helpers;
```

```rust
pub mod helpers {
    pub fn calculate(x: u64) -> u64 { x * 2 }
}
```

**Check:**
The first (semicolon) tells Rust the body is in `helpers.rs` or `helpers/mod.rs`. The second (curly brackets) defines the body right here in the current file.

### Practice 4 — Fix the Struct

**Prompt:** What is wrong?

```rust
pub struct Token {
    name: String,
    supply: u64,
}

// In main.rs:
let t = Token { name: String::from("SOL"), supply: 1_000_000 };
```

**Check:**
The fields `name` and `supply` are private. Either mark both `pub`, or provide a constructor function inside the module that builds the struct and returns it. External code cannot directly set private fields.

### Practice 5 — Write the `use` Statement

**Prompt:** You call `crate::state::token::TokenAccount` many times. How do you shorten it?

**Check:**
```rust
use crate::state::token::TokenAccount;
// Then use just: TokenAccount
```

---

## 10. Tiny Drills

Short repetitions. 1–3 minutes each.

- What is the difference between a binary crate and a library crate?
- Read this: `crate::instructions::transfer::handler(ctx)` — how many levels deep?
- What does `super::` do?
- You have `pub mod state;` in lib.rs. What file must exist?
- What does `pub use crate::instructions::transfer;` do that `use crate::instructions::transfer;` does not?
- Write the `use` statement to import everything from `anchor_lang::prelude` in one line
- Where does `src/instructions/transfer.rs` live in the module tree relative to lib.rs?

---

## 11. Active Recall

Answer without looking:

1. What are the three layers of Rust code organisation?
2. What is the difference between `src/main.rs` and `src/lib.rs`?
3. What does `crate::` mean at the start of a path?
4. What does `super::` mean?
5. What two things both need `pub` for a function to be callable from outside a module?
6. What is different about structs vs enums when it comes to privacy?
7. What does `use` do? How is `pub use` different?
8. How do you combine three imports from the same parent module into one line?
9. What does `use std::io::*` do?
10. What is the difference between `mod helpers;` and `mod helpers { }`?
11. Where must the file for a child module live?
12. What is the crate root for every Anchor program?

---

## 12. Relevance To Solana & Blockchain

| Lesson idea | Where it appears in Solana/blockchain | Why it matters |
|---|---|---|
| Library crate — lib.rs | Every Anchor program is a library crate | Programs don't run directly — they are called |
| `pub mod instructions;` in lib.rs | Standard Anchor pattern — declares all instruction modules | Without it, Rust can't find instruction files |
| `pub fn handler(...)` | Every instruction handler in Anchor | Private handlers can't be called by clients |
| `use anchor_lang::prelude::*` | Top of every Anchor file | Glob import of the entire Anchor API |
| `pub mod` + child files in folders | `src/instructions/transfer.rs` etc. | Standard Anchor project layout |
| `pub use` in Anchor's prelude | How Anchor surfaces `Account`, `Context`, `Pubkey` | Re-exporting from internal modules to prelude |
| `crate::state::TokenAccount` | Referencing your own state types in instructions | Absolute path within the crate |
| `super::*` in `#[program]` block | Brings enclosing module into scope | Standard Anchor boilerplate |

**Memory hook:** An Anchor program is a library crate. lib.rs is the front door. `pub mod` opens rooms. `pub fn` opens items. `use anchor_lang::prelude::*` is the master key that unlocks everything in the Anchor toolkit.

---

## 13. Relevance To AI Agents

| Lesson idea | Where it appears in AI agents | Why it matters |
|---|---|---|
| Library crate | Agent codebases often compile as libraries | The agent's tools and handlers are a library, not a standalone binary |
| Module tree for agent components | `tools/`, `memory/`, `routing/` each become a module | Same tree structure organises agent capabilities |
| `pub fn` for tool handlers | Public functions are the callable interface | Private helpers stay internal |
| `use crate::tools::search;` | Routing module calls into the search tool module | Clean path-based calling |
| `pub use` for re-export | An agent orchestrator re-exports available tools | External callers (orchestrators) see a clean interface |
| Glob import | `use crate::tools::*` in a small agent | Quick import of all tools in one line |
| File-backed modules | Each tool in its own file, registered in `tools/mod.rs` | Keeps agent code organised as it grows |

**Memory hook:** An AI agent module is a library crate. Each tool is a `pub fn` in a module. The orchestrator calls tools by path. `pub use` exposes the tools through a clean interface.

---

## 14. Transcript Coverage Check

| Transcript topic | Covered? | Where |
|---|---|---|
| Package vs crate definition | Yes | Part 1 |
| Binary crate — `src/main.rs` | Yes | Part 1 |
| Library crate — `src/lib.rs` | Yes | Part 1 |
| Package rules (0-1 library, any # binary) | Yes | Part 1 |
| Module tree structure | Yes | Part 2 |
| Restaurant module example | Yes | Part 2, synthesis |
| Absolute path with `crate::` | Yes | Part 3 |
| Relative path | Yes | Part 3 |
| `super::` | Yes | Part 3 |
| Private by default | Yes | Part 4 |
| `pub mod` + `pub fn` both needed | Yes | Part 4 |
| Struct fields private on `pub struct` | Yes | Part 4 |
| Enum variants all public on `pub enum` | Yes | Part 4 |
| `use` shortening paths | Yes | Part 5 |
| Idiomatic `use` for functions vs types | Yes | Part 5 |
| `as` alias | Yes | Part 5 |
| `pub use` re-export | Yes | Part 5 |
| External crates with `use` | Yes | Part 5 |
| Nested paths `use x::{a, b}` | Yes | Part 6 |
| `use std::io::{self, Write}` | Yes | Part 6 |
| Glob operator `*` | Yes | Part 6 |
| `mod name;` — file-backed module | Yes | Part 7 |
| Child module in subdirectory | Yes | Part 7 |
| Anchor connection throughout | Yes | Solana Connection section |

---

## 15. Final Study Checklist

- [ ] I know the difference between a package, a crate, and a module
- [ ] I know what makes a binary crate vs a library crate
- [ ] I can write an absolute path using `crate::`
- [ ] I know what `super::` does
- [ ] I know the two things that both need `pub` to make a function callable from outside
- [ ] I understand why struct fields are different from enum variants when it comes to privacy
- [ ] I can write a `use` statement and explain what it does
- [ ] I know the difference between `use` and `pub use`
- [ ] I can write a nested path import
- [ ] I know what the glob operator does
- [ ] I know the difference between `mod name;` and `mod name { }`
- [ ] I know where a child module's file must live
- [ ] I can explain how Anchor uses the module system
