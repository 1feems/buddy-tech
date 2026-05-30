# Overview — Lesson 4: Full Module System

> **Course:** Learning Rust for Solana
> **Lesson:** 4 of 17
> **Topic:** Full Module System
> **Recording:** https://www.youtube.com/watch?v=5RPXgDQrjio
> **Instructor:** Let's Get Rusty (Bogdan)
> **Estimated watch time:** 22 minutes

---

## What This Lesson Is About

Lesson 3 showed you how to split a Rust program into files using `pub mod` and `pub fn`. This lesson goes deeper — it explains the whole system underneath that: how Rust organises code into packages, crates, and modules, and gives you the tools to navigate that structure cleanly.

By the end of this lesson you will understand:
- What a **package** is and what a **crate** is
- The difference between a **binary crate** (a runnable program) and a **library crate** (reusable code)
- How to navigate module trees using **absolute paths** (`crate::`) and **relative paths**
- How to use `super::` to reference the parent module
- How the `use` keyword shortens long paths so you are not typing `crate::module::submodule::function` every time
- What `pub use` (re-exporting) does and why Anchor uses it
- How to import multiple items on one line with **nested paths**
- What the **glob operator** (`*`) does
- How Rust loads module code from separate files — and what the folder structure must look like for child modules

---

## Why This Matters for Solana

Every Anchor program you write is a **library crate** — it starts with `lib.rs`, not `main.rs`. The `use` statements at the top of every Anchor program (`use anchor_lang::prelude::*`) are exactly the glob operator this lesson covers. When you declare `pub mod instructions;` in `lib.rs` and put instruction files in an `instructions/` folder, that is the Modules in Separate Files pattern. This lesson is the map for reading and writing Anchor programs.

---

## Key Terms To Watch For

| Term | What it means |
|---|---|
| Package | What `cargo new` creates — contains one or more crates |
| Crate | A compilation unit — either a binary (runs) or a library (reused) |
| Binary crate | Built from `src/main.rs` — produces an executable |
| Library crate | Built from `src/lib.rs` — produces reusable code, no `main` |
| Crate root | The starting file Rust compiles (`main.rs` or `lib.rs`) |
| Module tree | The hierarchy of modules, like a folder tree |
| Absolute path | Path that starts from the crate root: `crate::module::function` |
| Relative path | Path that starts from where you are now: `module::function` |
| `super::` | Go up one level in the module tree — like `..` in a file path |
| `use` | Bring a path into scope so you don't repeat the full address |
| `pub use` | Bring into scope AND re-export it so external code can use it too |
| Nested paths | `use rand::{Rng, SeedableRng}` — import multiple items in one line |
| Glob operator | `use std::io::*` — bring everything public from a module into scope |

---

## Before You Watch

You do not need to set anything up. This is a watching lesson. Have your notes ready.

**One question to keep in mind as you watch:**
After watching, you should be able to answer: *What is the difference between `mod front_of_house;` with a semicolon and `mod front_of_house { }` with curly brackets?*

---

## After You Watch

Continue to the Synthesis page to review everything the recording covered.
