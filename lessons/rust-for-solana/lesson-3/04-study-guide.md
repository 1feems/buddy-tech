# Study Guide — Lesson 3: Basic Modules

> Use this after watching Trevor Sullivan's "Rust Functions and Modules" (modules section, ~9:36), reading the synthesis, and reviewing the post-lesson Q&A.
> Goal: remember the lesson, understand confusing parts, and practice the core skills.

---

## 1. Lesson Recap

- A module is a named container — a separate `.rs` file that holds related functions
- Declare a module file in `main.rs` with `pub mod filename;`
- The module name in `pub mod` must match the filename exactly (no `.rs`)
- Everything in a module is private by default — add `pub` to make things visible
- Call a module function using the path: `module_name::function_name(args)`
- `::` separates each level of the path — reads as "inside"
- Child modules live inside a parent module: `pub mod child { ... }` with curly braces
- A child module's path adds one more segment: `parent::child::function_name(args)`

---

## 2. Terms To Know

| Term | What it means | When you would use it | Why it matters |
|---|---|---|---|
| `mod` | Declares a module | Every module you create or reference | Core keyword — nothing is a module without it |
| `pub mod helpers;` | Include `helpers.rs` as a module | In `main.rs` or `lib.rs` | Tells Rust the file exists and should be compiled |
| `pub fn` | Public function — callable from outside the module | Any function another file needs to use | Without `pub`, callers get a compile error |
| Private by default | Rust hides module contents unless `pub` is written | Default for all items inside a module | Forces you to decide what is part of the public interface |
| `::` | Module path separator | When navigating into a module | Separates module name from function name |
| Path | Full address of a function: `helpers::get_full_name` | When calling from another module | Rust uses this to find the function |
| Child module | A module inside another module | When grouping code within a module | Creates a nested path |
| Inline module | `pub mod name { ... }` — body here, not a file | Small sub-groups in the same file | Does not need its own `.rs` file |
| File-backed module | `pub mod name;` — body is in `name.rs` | Most common for larger code | Keeps files separate and manageable |

---

## 3. Big Idea

Modules are Rust's filing system.

Without modules, every function in your program shares the same room — `main.rs`. With modules, each group of functions gets its own room (file). The rooms have locked doors. You decide which doors are open (`pub`) and which stay shut (private).

To enter a room, you use the address: `room_name::what_you_need`. Rust checks that address at compile time. If the room does not exist, or the door is locked, you get an error.

**Memory hook:** `pub mod helpers;` = "this room exists." `pub fn` = "this door is open." `helpers::function_name` = "go to that room and use that function."

---

## 4. Key Concepts

| Concept | Plain-English explanation | Example | Remember |
|---|---|---|---|
| `pub mod helpers;` | Tell Rust to include `helpers.rs` | `pub mod helpers;` at top of `main.rs` | Filename must match the module name |
| Private by default | Functions without `pub` are hidden from other files | `fn private_helper()` in `helpers.rs` | Callers outside the file cannot see it |
| `pub fn` | Open the door for this function | `pub fn get_full_name(...)` | Required for any function called from another file |
| `helpers::name` | Address of a function in a module | `helpers::get_full_name("A", "B")` | Module name first, then `::`, then function |
| Child module | A module inside `pub mod { }` | `pub mod name_helpers { ... }` | Adds one more segment to the path |
| Nested path | Path through parent and child | `helpers::name_helpers::get_full_name` | Each `::` goes one level deeper |

---

## 5. How To Choose

| If you need... | Use... | Why |
|---|---|---|
| A separate file for a group of functions | `pub mod filename;` in `main.rs` | Creates a file-backed module |
| A function in that file to be callable elsewhere | `pub fn` in the module file | Without `pub`, it stays private |
| A sub-group inside an existing module | `pub mod child_name { ... }` inside the module file | Inline child module — no extra file needed |
| To call a function from another module | Full path: `module::function_name()` | Without the prefix, Rust searches the current scope |
| Internal helpers that callers should not touch | `fn` without `pub` | Stays private — your module's internals |

---

## 6. Common Confusions

| Confusion | Clear answer | Quick example |
|---|---|---|
| I declared `pub mod helpers;` but still get an error | The module declaration is not enough — you also need `pub fn` on the function inside the file | Add `pub` before `fn` in `helpers.rs` |
| I wrote `helpers::get_full_name` but get "function is private" | The function inside the module must also have `pub` | Change `fn get_full_name` to `pub fn get_full_name` in `helpers.rs` |
| What happens if I just write `fn` without `pub` in a module? | The function is private — only callable from within the same file | `fn internal_helper()` — fine inside `helpers.rs`, invisible to `main.rs` |
| What is the difference between `mod name;` and `mod name { ... }`? | `;` means the body is in a file. `{ }` means the body is right here. | `pub mod helpers;` (file) vs `pub mod child { ... }` (inline) |
| Why does Rust not just find my function automatically? | Rust does not scan files — you must declare each module explicitly | The `pub mod helpers;` declaration is the explicit announcement |

---

## 7. Beginner Traps

| Trap | What goes wrong | How to avoid it |
|---|---|---|
| Forgetting `pub` on the function inside the module | Compile error: "function is private" even though you declared the module | Every function that other files call needs `pub fn` |
| Module name does not match filename | Compile error: "file not found for module" | `pub mod helpers;` needs `helpers.rs` — names must match exactly |
| Calling `function_name()` without `module::` prefix | Compile error: "cannot find function in this scope" | Always use the full path: `helpers::function_name()` |
| Forgetting `pub` on the child module itself | Even if functions inside are `pub fn`, they are unreachable | Mark child modules with `pub mod`, not just `mod` |
| Putting the `pub mod` declaration in the wrong file | Rust cannot find the module | `pub mod helpers;` belongs in `main.rs` or `lib.rs`, not inside another module file |

---

## 8. Compiler Errors As Clues

| Error or warning | What it means | What to check |
|---|---|---|
| `cannot find function in this scope` | Rust is looking in the current scope — no module prefix | Add the module path: `helpers::function_name()` |
| `function is private` | The function exists in the module but is not public | Add `pub` before `fn` in the module file |
| `file not found for module` | The `.rs` file named in `pub mod` does not exist | Check spelling and that the file is in `src/` |
| `module is private` | A module is declared without `pub` | Add `pub` before `mod` |
| `unresolved module` | Rust cannot find the module | Same as "file not found" — check name and location |

---

## 9. Practice

### Practice 1 — Read the Path

**Prompt:** What does this call do?

```rust
let result = helpers::name_helpers::get_full_name("Alice", "Smith");
```

**Check:**
- `helpers` — go into the `helpers` module (the file `helpers.rs`)
- `::name_helpers` — go into the child module `name_helpers` inside `helpers.rs`
- `::get_full_name("Alice", "Smith")` — call that function with two arguments

### Practice 2 — Spot the Missing `pub`

**Prompt:** What is wrong?

```rust
// helpers.rs
fn calculate_fee(amount: u64) -> u64 {
    return amount / 100;
}

// main.rs
pub mod helpers;

fn main() {
    let fee = helpers::calculate_fee(1_000_000);
    println!("{}", fee);
}
```

**Check:**
`fn calculate_fee` should be `pub fn calculate_fee`. Without `pub`, `calculate_fee` is private to `helpers.rs` and cannot be called from `main.rs`.

### Practice 3 — Fix the Module Declaration

**Prompt:** What is wrong?

```rust
// main.rs
pub mod math_helpers;

// File exists as: src/math.rs (not src/math_helpers.rs)
```

**Check:**
The module name in `pub mod math_helpers;` must match the filename. Either rename the file to `math_helpers.rs` or change the declaration to `pub mod math;`.

### Practice 4 — Write the Call

**Prompt:** Given this module structure, how do you call `check_balance`?

```rust
// helpers.rs
pub mod validation {
    pub fn check_balance(balance: u64) -> bool {
        return balance > 0;
    }
}
```

**Check:**
```rust
let result = helpers::validation::check_balance(500_000);
```
Three segments: the file module (`helpers`), the child module (`validation`), and the function (`check_balance`).

---

## 10. Tiny Drills

Short repetitions. These should take 1–3 minutes each.

- Read this: `pub mod instructions;` — what file is Rust looking for?
- Read this: `instructions::transfer::handler(ctx, amount)` — how many module levels?
- Spot the bug: `pub mod helpers;` declared in `main.rs`, but `helpers.rs` does not exist
- Say what happens: `fn secret_helper()` without `pub` in `helpers.rs` — can `main.rs` call it?
- Write the declaration: you have a file `src/math.rs` that you want to use as a module
- Write the path: call `add_numbers` from a module called `utils`

---

## 11. Active Recall

Answer without looking:

1. What keyword declares a module in Rust?
2. How do you declare a module backed by a file?
3. What is the default visibility of a function inside a module?
4. What keyword makes a function visible from outside its module?
5. What syntax do you use to call a function from a module?
6. What does `::` mean?
7. What error do you get when `pub mod helpers;` is declared but `helpers.rs` does not exist?
8. How do you create a child module inside a parent module?
9. What path do you use to call a function inside a child module?
10. Why does Anchor require instruction handlers to be `pub fn`?

---

## 12. Relevance To Solana & Blockchain

| Lesson idea | Where it appears in Solana/blockchain | Why it matters |
|---|---|---|
| `pub mod` declaration | `lib.rs` declares `pub mod instructions;`, `pub mod state;`, `pub mod errors;` | Anchor programs always split across modules |
| `pub fn` for visibility | Every instruction handler in Anchor must be `pub fn` | Private instructions cannot be called by clients |
| Private functions | Internal validation helpers with no `pub` | Keeps program internals hidden from clients |
| Module path `module::function` | `instructions::transfer::handler(ctx, amount)` | Anchor calls instruction handlers by path |
| Child modules | `instructions` folder contains `transfer.rs`, `initialize.rs` as sub-modules | Real programs have many instructions organised into sub-modules |

**Memory hook:** Anchor = module system applied to blockchain programs. Every lesson 3 concept runs Anchor.

---

## 13. Relevance To AI Agents

| Lesson idea | Where it appears in AI agents | Why it matters |
|---|---|---|
| Module = file of related functions | Agent codebases split tools, memory, routing into separate files | Same organisation pattern — `tools.rs`, `memory.rs`, `routing.rs` |
| `pub fn` for tool handlers | Agent tools exposed to the orchestrator need to be callable | Private helpers stay internal; public handlers are the interface |
| Module path | `tools::search::run_query(input)` — tool router calls by path | Clean addressing without importing everything |
| Private by default | Agent internals — caching logic, retry handling — stay private | Only the tool's execution function is exposed |

**Memory hook:** An agent module is a tool file. The interface is `pub fn`. The internals stay private.

---

## 14. Transcript Coverage Check

| Transcript topic | Covered? | Where |
|---|---|---|
| Moving function to a separate file | Yes | Worked example 1 |
| `pub mod helpers;` declaration | Yes | Worked example 2 |
| "cannot find function in scope" error | Yes | Common confusions |
| `helpers::function_name` call syntax | Yes | Worked example 3 |
| Function private by default | Yes | Worked example 4, key concepts |
| Adding `pub fn` to make function public | Yes | Worked example 4 |
| Child module with `pub mod { }` inline | Yes | Worked example 5 |
| Nested path `helpers::name_helpers::function` | Yes | Worked example 5 |
| "unresolved module" error (wrong filename) | Yes | Worked example 6 |
| VS Code autocomplete for public modules | Lightly — editor-specific, not core concept | Not in lesson pages |

---

## 15. Final Study Checklist

- [ ] I know the main idea
- [ ] I know the key terms
- [ ] I can write a `pub mod` declaration correctly
- [ ] I understand why functions are private by default
- [ ] I can call a module function using the full path
- [ ] I can avoid the beginner traps
- [ ] I can read the compiler errors as clues
- [ ] I completed the practice
- [ ] I can explain the Solana/blockchain relevance
- [ ] I can explain the AI agent relevance
