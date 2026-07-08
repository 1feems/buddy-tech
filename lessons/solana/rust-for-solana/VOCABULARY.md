# Rust for Solana, Vocabulary

All key terms organized into flashcard decks. 20–25 terms per deck.
Source of truth for the flashcard build.

---

## Flashcard Deck Map

These are the 12 decks on the live site at rust-bud.vercel.app/flashcards. Each row maps to the exercise(s) it reinforces, the vocabulary source sections it pulls from, and how many terms are currently assigned.

| Deck | Exercise(s) | Key terms covered | Terms mapped | Status |
|---|---|---|---|---|
| VALUES | 01-variables, 02-numbers | let, mut, immutable, shadowing, destructuring, const, _, integer, u64, u8, f64, as | 17 | Building |
| TYPES | 02-numbers, 03-chars-bools | char, bool, unit type, i32, u32, type inference, println, {:?}, [u8;32], usize | 12 | Building |
| FUNCTIONS | 05-functions | fn, parameter, argument, return type, implicit return, scope, diverging function, never type | 10 | Building |
| OWNERSHIP | 06-ownership | owner, move, copy, clone, drop, stack, heap, ownership rules, mutability on transfer | 12 | Building |
| BORROWING | 07-borrowing | borrow, mutable borrow, borrow checker, dereference, borrowing rules, dangling reference, lifetime, scope | 8 | Ready |
| STRINGS | 08-string-vs-str | String, &str, push_str, push, +, as_str, to_string, chars, coercion, as_bytes, into_bytes | 16 | Building |
| SLICES | 09-slices | array, slice, [T;N], len, indexing, get, two-word object, enumerate | 8 | Building |
| TUPLES | 10-tuples | tuple, tuple type signature, tuple indexing, destructuring, nested tuple | 13 | Building |
| STRUCTS | 11-structs | struct, field, instance, impl, self, method, field init shorthand, struct update syntax, tuple struct | 19 | Building |
| ENUMS | 12-enums | enum, variant, EnumName::Variant, discriminator, tuple-like variant, struct-like variant | 8 | Building |
| OPTION | 13-option | Option, Some, None, unwrap, is_some, is_none | 6 | Ready |
| FLOW | 04-statements-expressions, 14-flow-control | if/else, for, while, loop, break, continue, loop labels, match, pattern, if let, ranges | 29 | Trim to ~16 |

**Notes:**
- FLOW (29) is oversized, trim to ~16 before building.
- TYPES deck covers number types (i32, u32) and primitive types (char, bool) across two exercises.

---

## Deck Descriptions

Copy for each deck card and page header. Source of truth for flashcard landing and deck pages.

**VALUES**, Values are the pieces of data your program works with. This deck covers how to store values in variables with `let`, make them mutable with `mut`, and use common number values like integers and floating-point numbers.

**TYPES**, Every value in Rust has a specific type. This deck covers the primitive types: `char` for single characters, `bool` for true or false, and numeric types like `i32`, `u32`, `f64`, and `usize`.

**FUNCTIONS**, Functions are reusable blocks of code that perform a task. This deck covers how to define them with `fn`, pass values as parameters, and return results.

**OWNERSHIP**, Ownership is how Rust manages memory without a garbage collector. This deck covers Rust's three ownership rules: every value has one owner, ownership can move between variables, and values are automatically dropped when their owner goes out of scope.

**BORROWING**, Borrowing lets you use a value without taking ownership. This deck covers shared and mutable references, the rules enforced by the borrow checker, and how Rust prevents dangling references.

**STRINGS**, Rust has two main string types. This deck covers `String`, which owns its data and can grow, and `&str`, a borrowed string slice used for reading text.

**SLICES**, A slice is a borrowed view into part of a collection. This deck covers array slices, string slices, and how slices let you work with data without copying it.

**TUPLES**, A tuple groups values of different types into a single compound value. This deck covers creating tuples, accessing elements with dot notation, and unpacking them with destructuring.

**STRUCTS**, A struct is a custom type that groups named fields together. This deck covers how to define structs, attach methods with `impl`, and use patterns like field shorthand and struct update syntax.

**ENUMS**, An enum is a type that can represent one of several named variants. This deck covers creating enums, storing data inside variants, and using them to model different states safely.

**OPTION**, `Option` is Rust's way of representing an optional value. Instead of null, you use `Some(value)` when a value exists and `None` when it doesn't. This deck covers matching, checking, and safely unwrapping options.

**FLOW**, Control flow determines which code runs and when. This deck covers `if`, all three loop types, `match` for pattern matching, and `if let` for simpler one-pattern matches.

---

## Deck 1, The Basics

*Source: Lesson 1 + transcript sections 00:06:19 Variables, 00:27:07 Numbers, 01:09:51 Chars/Bools, 01:17:55 Statements & Expressions*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `let` | Creates a new variable | Every time you store a value | VALUES |
| `mut` | Allows a variable to change after it is set | When your program needs to update state | VALUES |
| Immutable | Cannot change after being set | Default Rust variable behavior | VALUES |
| Variable | A named value | `let age = 25;` | VALUES |
| Unit type | Rust's empty value, means "nothing" | When a function returns nothing meaningful | TYPES |
| Integer | A whole number | Counts, balances, indexes | VALUES |
| Signed integer | Integer that can be negative (`i8`, `i32`, `i64`) | Temperatures, gains/losses | VALUES |
| Unsigned integer | Integer that cannot be negative (`u8`, `u32`, `u64`) | Balances, counts, addresses | VALUES |
| `u64` | Unsigned 64-bit integer, whole number, no negatives | Payment amounts, token balances, timestamps | VALUES |
| `u8` | Unsigned 8-bit integer, 0 to 255 | Bytes, wallet address components | VALUES |
| Floating point | A decimal number (`f32`, `f64`) | Measurements, rarely used in Solana | VALUES |
| `f64` | A 64-bit decimal number | Avoid in Solana, use integer lamports instead | VALUES |
| `bool` | `true` or `false`, nothing else | Status flags: `is_paid`, `is_verified` | TYPES |
| `char` | One character, single quotes | `'A'`, `'🔥'`, single symbols, not strings | TYPES |
| `&str` | A piece of text, borrowed string slice | Labels, names, error messages | STRINGS |
| `String` | Owned, growable text | Text you build or change at runtime | STRINGS |
| Tuple | A group of mixed-type values, fixed size | `("Alice", 25, true)` | TUPLES |
| Array | A fixed list where every item is the same type | `[1, 2, 3]` | SLICES |
| Slice | A borrowed window into part of an array | `&scores[1..4]`, start included, end excluded | SLICES |
| `as` | Converts one type to another | When you need two different types to work together | VALUES |
| `println!` | Prints a line to the terminal | Debugging or showing output | TYPES |
| `{:?}` | Debug print formatting | Printing arrays and tuples that `{}` cannot print | TYPES |
| `[u8; 32]` | An array of exactly 32 unsigned bytes | Wallet addresses on Solana | TYPES |
| Shadowing | Reusing a variable name with a new `let` binding, the old value is replaced | Transforming a value while keeping the same name: `let amount = "1000"; let amount: u64 = amount.parse().unwrap();` | VALUES |
| `_` | Prefix for variables the compiler should not warn about as unused; also ignores a value in patterns | `let _unused = 5;` or skipping a tuple element in destructuring | VALUES |
| Destructuring | Unpacking a tuple or struct into individual named variables in one line | `let (plan, fee) = (1_000_000u64, 50_000u64);` | VALUES |
| `const` | A value that never changes, must have an explicit type; cannot be computed at runtime | `const MAX_FEE: u64 = 50_000;`, storing fixed limits or rates | VALUES |
| Statement | A line of code that ends in `;` and performs an action but returns no value | `let x = 5;` and `println!("hi");` are both statements | FLOW |
| Expression | Code that evaluates to a value, no semicolon at the end | `5 + 3`, `if x > 0 { x }`, and `{ let y = 2; y }` are all expressions | FLOW |
| `if` / `else` | A conditional expression, in Rust, `if` returns a value, so both branches must produce the same type | `let label = if score > 90 { "A" } else { "B" };` | FLOW |
| Block | A group of statements in curly braces, the last expression (no semicolon) becomes the block's return value | `let result = { let x = 3; x * 2 };`, result is 6 | FLOW |

---

## Deck 2, Functions

*Source: Lesson 2 + transcript section 01:24:50 Functions*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `fn` | The keyword that starts a function definition | Every function you write | FUNCTIONS |
| Function | A named block of code with typed inputs and optional output | Any time you want reusable logic | FUNCTIONS |
| Parameter | A typed input slot in the function signature: `name: &str` | When declaring what a function accepts | FUNCTIONS |
| Argument | The actual value passed when calling: `"Shane"` | When you call a function | FUNCTIONS |
| `->` | Arrow separating parameters from the return type | When a function gives a value back |, |
| Return type | The type of value a function sends back | Declared after `->`, if you declare it, you must return it | FUNCTIONS |
| `return` | Sends a value back to the caller and exits the function | At the end of a function that gives something back | FUNCTIONS |
| `format!` | Macro that builds a new `String` from a template | When you need text as a value, not printed |, |
| `#[allow(dead_code)]` | Suppresses the "function never used" compiler warning | During development before all functions are wired up |, |
| Attribute | A tag above an item that changes how the compiler processes it | `#[allow(dead_code)]`, `#[derive(...)]` |, |
| Implicit return | The last expression in a function body without a semicolon is automatically returned, no `return` keyword needed | `fn add(x: i32, y: i32) -> i32 { x + y }`, `x + y` is the implicit return | FUNCTIONS |
| Scope | The block of code where a variable is valid, from its declaration to the closing `}` | A variable declared inside `{ }` cannot be used outside that block | FUNCTIONS |
| Diverging function | A function that never returns to the caller, its return type is `!` | When a function always panics, loops forever, or exits the program | FUNCTIONS |
| `!` (never type) | The return type of a function that never returns | `fn never_return() -> ! { panic!() }` | FUNCTIONS |
| `unimplemented!` | A macro that panics with "not yet implemented", used as a placeholder | When writing function structure before filling in the logic |, |
| `todo!` | A macro that panics with "not yet implemented", identical to `unimplemented!` in practice | Placeholder for code you plan to write later |, |

---

## Deck 3, Ownership

*Source: Lesson 5 (partial) + transcript section 01:32:53 Ownership*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Owner | The variable responsible for a value, when it goes out of scope, the value is freed | Always, every value has exactly one | OWNERSHIP |
| Move | Transferring ownership to a new variable, the original can no longer be used | When passing a `String` or `Vec` to a function | OWNERSHIP |
| Copy | Duplicating a value so both the original and the new variable stay valid | Integers, booleans, floats, they copy automatically | OWNERSHIP |
| Clone | An explicit full copy of a heap-allocated value | `s1.clone()`, use when you need two separate values | OWNERSHIP |
| Drop | When a value goes out of scope and its memory is freed | Happens automatically at the `}` that closes the scope | OWNERSHIP |
| Stack | Fast memory for values with a known, fixed size, last in, first out, like a stack of plates | `i32`, `bool`, `char`, all stored on the stack; automatically freed when a function ends | OWNERSHIP |
| Heap | Flexible memory for values that grow or have unknown size, the variable holds a pointer to the location | `String`, `Vec`, heap-stored; requires ownership tracking to know when to free | OWNERSHIP |
| Ownership rules | Rust's three rules: (1) every value has exactly one owner, (2) only one owner at a time, (3) when the owner goes out of scope, the value is dropped | The foundation of how Rust manages memory without a garbage collector | OWNERSHIP |
| Ownership into function | Passing a `String` to a function moves ownership to the function parameter, the caller's variable is no longer valid after the call | When a helper takes a wallet address and the caller still needs it afterward | , |
| Return ownership | A function can give ownership back by returning the value, add `-> String` and put the variable as the last expression | The only way to use a value in `main` after passing it to a function that takes ownership | , |
| `as_bytes()` | Borrows a `String` as a byte slice, the original string stays valid | When you need to inspect bytes without consuming the string | STRINGS |
| `into_bytes()` | Consumes a `String` and converts it to a `Vec<u8>`, the original is gone afterward | When you need the raw bytes and will no longer use the string | STRINGS |
| `Box<T>` | Allocates a value on the heap and gives you a pointer to it, the variable holds an address, not the value | When you need to heap-allocate a type that would normally go on the stack |, |
| Mutability on transfer | When ownership moves to a new variable, the new variable sets its own mutability, even if the original was immutable | `let mut s1 = s;`, `s1` can be mutated even if `s` was declared without `mut` | , |

---

## Deck 4, Borrowing

*Source: Lesson 5 (partial) + transcript section 02:24:06 Borrowing + 02:47:45 String vs &str*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Borrow | A read-only reference, use a value without taking ownership | When a function only needs to read a value | BORROWING |
| Mutable borrow | A read-write reference, use and change a value | When a function needs to modify a value | BORROWING |
| Borrow checker | The compiler system that enforces borrowing rules at compile time, no runtime cost | When Rust refuses to compile because two mutable references exist at the same time | BORROWING |
| Dereference | Follow a reference to get the actual value it points to | `*count += 1;`, required when you want to modify the value behind a `&mut` reference | BORROWING |
| Scope | The block a variable lives in, between `{` and `}` | Determines when a value is dropped | BORROWING |
| Lifetime | How long a reference stays valid, compiler tracks this automatically | You read lifetimes in Anchor (`'info`); rarely write them yourself | BORROWING |
| Borrowing rules | Two rules: (1) either one mutable reference OR any number of immutable ones, never both at the same time; (2) references must always be valid | How Rust prevents data races and dangling pointers at compile time | BORROWING |
| Dangling reference | A reference to data that has already been freed, the pointer points at nothing valid | Rust refuses to compile this: `fn dangle() -> &String { let s = String::from("x"); &s }`, `s` is dropped when the function ends | BORROWING |
| `&'static str` | A string slice that lives for the entire program lifetime, string literals are this type | `let s: &'static str = "hello";`, the value is baked into the binary | STRINGS |
| String slice | A borrowed view into part of a `String`, returns `&str`; the end index is excluded | `&s[0..5]`, the first 5 characters without taking ownership of the string | SLICES |
| `push_str()` | Appends a `&str` to a mutable `String` | `s.push_str("_pro");`, adding multiple characters to a plan name | STRINGS |
| `push()` | Appends a single `char` to a mutable `String` | `s.push('!');`, adding one character | STRINGS |
| `as_str()` | Converts a `String` to a `&str`, borrows without moving | When a function expects `&str` but you have a `String`: `s.as_str()` or just `&s` | STRINGS |
| `.to_string()` | Converts a `&str` to an owned `String` | `"basic".to_string()`, when you need to own a copy of a string literal | STRINGS |
| `chars()` | Returns an iterator over the individual characters of a string | `for c in s.chars() { ... }`, the safe way to loop over characters | STRINGS |
| Slice | A borrowed view into part of a collection, does not take ownership | `&arr[1..3]`, borrows elements 1 and 2 from an array without moving the array | SLICES |
| Array | A fixed-size collection where every element is the same type, length is part of the type | `[i32; 5]`, an array of 5 integers; length must be known at compile time | SLICES |
| `.get(i)` | Returns `Option<&T>` for an index, safe access that returns `None` instead of panicking | `arr.get(10)`, use when the index might be out of bounds | SLICES |
| `usize` | An unsigned integer whose size matches the computer's architecture, 8 bytes on 64-bit | Used for memory sizes, slice lengths, and array indexes, the type Rust uses internally for positions | TYPES |
| Slice as two-word object | A slice reference stores two things: a pointer to the start of the data and the length | Explains why slices must always appear as references `&[T]`, the compiler doesn't know the size at compile time | , |
| Coercion | A reference to a `String` is automatically converted to `&str` by the compiler | Functions that take `&str` also accept `&String` without you calling `.as_str()`, Rust handles it | STRINGS |

---

## Deck 5, Modules

*Source: Lessons 3 + 4*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `mod` | Declares a module | Every time you create or reference a module |, |
| `pub mod helpers;` | Tell Rust to include `helpers.rs` as a module | In `main.rs` or `lib.rs` when code is split into files |, |
| `pub fn` | A public function, callable from outside its module | Any function another file needs to use |, |
| Private by default | Everything inside a module is hidden unless `pub` is written | Default Rust behavior, you choose what is visible |, |
| `::` | Module path separator | When navigating into a module: `helpers::function_name` |, |
| Path | The full address of a function: `helpers::get_full_name` | When calling a function from another module |, |
| Child module | A module declared inside another module | When you want to group within a module further |, |
| Inline module | `pub mod name { ... }`, body is right here, not a file | Small sub-groups that do not need their own file |, |
| File-backed module | `pub mod name;`, body is in `name.rs` | Most common for larger code, keeps files separate |, |
| Package | The whole project, what `cargo new` creates | The container for all your crates |, |
| Crate | A compilation unit, either binary or library | The unit Rust actually compiles |, |
| Binary crate | Built from `main.rs`, produces an executable you can run | Regular programs with `fn main` |, |
| Library crate | Built from `lib.rs`, no `fn main` | Reusable code and every Anchor program |, |
| Crate root | The starting file for compilation (`main.rs` or `lib.rs`) | Where absolute paths begin |, |
| `crate::` | Start an absolute path at the crate root | When calling across modules, always correct even if code moves |, |
| `super::` | Go up one module level | Calling a function in the parent module, like `../` in a file path |, |
| `use` | Bring a path into scope as a shortcut | When you want to stop typing the full path every call |, |
| `pub use` | Bring into scope AND re-export it to callers | Making internal paths publicly accessible, Anchor uses this |, |
| `as` | Rename an import | When two imports share the same name |, |
| Nested path | `use x::{a, b, c}`, import multiple things from one parent | Keeps the import section tidy |, |
| Glob `*` | Import everything public from a path | `use anchor_lang::prelude::*`, one line for everything |, |
| `mod name;` | Module body is in a separate file | File-backed modules |, |
| `mod name { }` | Module body is inline right here | Small modules that do not need their own file |, |

*✅ Full at 23 terms, may trim 3 lowest-priority to stay at 20.*

---

## Deck 6, Structs + Enums

*Source: Lessons 6 + 7*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Struct | A custom type that groups named fields together | Defining account data, payment plans, subscribers | STRUCTS |
| Field | One named value inside a struct | `username: String`, `balance: u64` | STRUCTS |
| Instance | A specific struct with actual values filled in | `let user = User { username: "Alice", ... }` | STRUCTS |
| `impl` | Where you attach methods to a struct | Adding functions that belong to the struct | STRUCTS |
| `self` | The current instance inside an `impl` block, `&self` reads, `&mut self` modifies | Inside any method on a struct | STRUCTS |
| `#[account]` | Anchor macro that turns a struct into a serializable on-chain account | Every account that stores data on Solana | ANCHOR |
| Enum | A type that can be exactly one of several named options | Subscription status, payment state, instruction results | ENUMS |
| Variant | One of the options inside an enum: `Active`, `Expired` | Matching or creating an enum value | ENUMS |
| `match` | Handles every variant of an enum, compiler enforces completeness | Branching on a `Result`, `Option`, or custom enum | FLOW |
| `Option<T>` | Either `Some(value)` or `None`, Rust's way of saying "might not exist" | Any value that could be absent, replaces null | OPTION |
| `Result<T, E>` | Either `Ok(value)` or `Err(error)`, success or failure | Any operation that can fail |, |
| `#[error_code]` | Anchor macro for defining custom program errors as an enum | When your program needs specific error messages | ANCHOR |
| `require!` | Anchor macro for validation, returns your error if a condition fails | Checking conditions before processing a payment | ANCHOR |
| Method | A function in an `impl` block that takes `self`, `&self`, or `&mut self` as its first parameter, called with `.` on an instance | `wallet.deposit(amount)`, the function belongs to the struct | STRUCTS |
| `&self` | Gives read-only access to a struct instance inside a method, does not take ownership | `fn balance(&self) -> u64`, when the method only needs to read fields | STRUCTS |
| `&mut self` | Gives mutable access to a struct instance inside a method, lets the method change fields; the variable must be `mut` | `fn deposit(&mut self, amount: u64)`, when the method needs to modify the struct | STRUCTS |
| Associated function | A function in `impl` with no `self` parameter, called with `::` not `.` | `Wallet::new()`, the idiomatic Rust constructor pattern | STRUCTS |
| `#[derive(Debug)]` | An attribute that gives a struct or enum the ability to be printed with `{:?}` | Add above any struct you want to inspect during development |, |
| Field init shorthand | When a variable name matches a field name, you can write it once instead of `field: field` | `User { email, username }` instead of `User { email: email, username: username }` | STRUCTS |
| Struct update syntax | `..other` copies all remaining fields from an existing instance | `let user2 = User { email: new_email, ..user1 };`, change one field, copy the rest | STRUCTS |
| `Vec<T>` | A growable list where all elements are the same type | `let mut v: Vec<u64> = Vec::new(); v.push(1_000_000);`, the main way to store a dynamic list |, |
| `Some(value)` | The `Option` variant that contains a value | `Some(42)`, when the result is present | OPTION |
| `None` | The `Option` variant that means no value, Rust's replacement for null | `None`, when there is nothing to return; must be handled explicitly | OPTION |
| `unwrap()` | Pulls the value out of `Some`, panics if the value is `None` | `option.unwrap()`, only use when you are certain the value exists; avoid in production code | OPTION |
| `is_some()` / `is_none()` | Checks whether an `Option` has a value or not, returns `bool` | `if option.is_some() { ... }`, the clean way to check before acting, without destructuring | OPTION |
| `Ok(value)` | The `Result` variant for success, holds the return value | `Ok(new_balance)`, the operation worked |, |
| `Err(reason)` | The `Result` variant for failure, holds the error reason | `Err("Insufficient funds")`, the operation failed; caller must handle it |, |
| Discriminator | An integer Rust assigns to each variant automatically (starting at 0) to identify it numerically | Lets you convert a variant to a number with `as`: `Direction::North as u8` gives `0` | ENUMS |
| Explicit discriminator | Manually assigning specific numbers to variants instead of letting Rust count from 0 | `enum Status { Active = 1, Paused = 2, Cancelled = 3 }`, use when numbers must match a protocol or spec | , |
| Tuple variant | An enum variant that holds unnamed values in parentheses: `Write(String)` | When a variant needs to carry data but named fields are unnecessary | ENUMS |
| Struct variant | An enum variant with named fields in curly braces: `Move { x: i32, y: i32 }` | When the data inside a variant is complex enough to benefit from named fields | ENUMS |
| Unit variant | An enum variant with no data at all: `Quit` | When one of the options just means "this happened" with no extra information needed | ENUMS |

---

## Deck 7, Error Handling + Traits + Generics

*Source: Lessons 9 + 10 + 11*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `Result<T, E>` | Either `Ok(value)` or `Err(error)`, never both | Any function that can succeed or fail |, |
| `Option<T>` | Either `Some(value)` or `None`, Rust's version of "might not exist" | Any value that could be absent |, |
| `?` operator | Propagates an error up, if `Err`, return it; if `Ok`, unwrap and continue | Inside functions that return `Result`, keeps code clean |, |
| `require!` | Anchor macro, check a condition, return a custom error if false | Validating payment amounts, account states, permissions | ANCHOR |
| `#[error_code]` | Anchor attribute, marks an enum as a set of program error types | Defining all the ways your program can fail | ANCHOR |
| Trait | Defines shared behavior, like an interface | When different types need to do the same thing |, |
| `Display` | Trait for how a type prints with `{}` | Implementing human-readable output |, |
| `Debug` | Trait for how a type prints with `{:?}` | Printing structs during development |, |
| `Clone` | Trait that makes an explicit copy of a value | When you need a duplicate of a struct |, |
| `Copy` | Trait for implicit copies, integers and booleans are `Copy` | Simple types that should copy automatically |, |
| `PartialEq` | Trait that allows `==` comparisons between two values | Testing whether two values are equal |, |
| `AnchorSerialize` | Converts a struct to bytes to store on-chain | Required on every Anchor account struct | ANCHOR |
| `AnchorDeserialize` | Reads bytes from an account and rebuilds the struct | Required on every Anchor account struct | ANCHOR |
| `Default` | Provides a zero or empty starting value for each field | Initializing account data with safe defaults | ANCHOR |
| Generic `<T>` | A placeholder type, filled in when the code is actually used | Writing functions or structs that work with any type |, |
| Lifetime `'a` | A label for how long a reference stays valid | Telling the compiler when a reference must still be alive |, |
| `'info` | The standard lifetime name in Anchor context structs | Every `Context<'info, T>` in an Anchor instruction | ANCHOR |
| Monomorphization | Rust compiles a separate version of generic code for each type used, no runtime cost | Happens automatically, explains why generics are fast |, |
| Recoverable error | An expected failure the program can handle and keep running | User overdraft, missing account, invalid input, use `Result` and let the caller decide what to do |, |
| Unrecoverable error | A programming mistake so severe the program cannot safely continue | Use `panic!`, the only safe response is to stop immediately |, |
| Error propagation | Passing an error up to the calling function with `?` instead of handling it locally | When a function isn't the right place to decide what to do with an error |, |
| Static dispatch | The compiler resolves the exact type at compile time, faster; no runtime overhead | `impl Trait` in function parameters, a separate version of the function is compiled for each type |, |
| Dynamic dispatch | The type is resolved at runtime using a V-table, slightly slower but flexible | `Box<dyn Trait>`, needed when you don't know the type until the program is actually running |, |

---

## Deck 8, Anchor + Solana

*Source: Lesson 15*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Anchor | A framework for writing Solana programs, handles boilerplate and security checks automatically | Every Anchor program you write | ANCHOR |
| `#[program]` | Marks the module that contains your instruction handlers | The main module in every Anchor program | ANCHOR |
| `#[account]` | Turns a struct into an on-chain account with automatic serialization | Every struct that stores data on Solana | ANCHOR |
| `#[derive(Accounts)]` | Generates account validation code for an instruction's input struct | Every instruction accounts struct | ANCHOR |
| `Context<T>` | The first parameter of every instruction, holds all accounts and program data | Every instruction handler | ANCHOR |
| `ctx.accounts` | Access the accounts passed into an instruction | Inside any instruction handler | ANCHOR |
| `Account<'info, T>` | A validated, deserialized account of type `T` | When you want Anchor to check and load an account | ANCHOR |
| `Signer<'info>` | An account that must have signed the transaction | Validating who is allowed to call an instruction | ANCHOR |
| `SystemProgram<'info>` | The Solana system program, handles account creation | When creating new accounts | ANCHOR |
| PDA | Program Derived Address, an account address controlled by your program, not a private key | Storing per-user state like subscriptions | ANCHOR |
| `seeds` | The values used to derive a PDA address | `#[account(seeds = [b"subscription", user.key().as_ref()])]` | ANCHOR |
| `bump` | A nonce added to make the PDA address valid, stored in the account | Part of every PDA derivation | ANCHOR |
| `init` | Anchor constraint that creates a new account | When an instruction needs to set up a new on-chain account | ANCHOR |
| `mut` constraint | Marks an account as writable, required to change its data | `#[account(mut)]` on any account you modify | ANCHOR |
| `has_one` | Validates that one account's field matches another account's key | Checking that a subscription belongs to the right plan | ANCHOR |
| `close` | Anchor constraint that closes an account and returns its rent to a wallet | When a subscription is cancelled | ANCHOR |
| IDL | Interface Definition Language, the JSON file Anchor generates describing your program | Used by clients (TypeScript) to interact with the program | ANCHOR |
| Lamport | The smallest unit of SOL, 1 SOL = 1,000,000,000 lamports | All payment amounts in Solana programs | ANCHOR |
| `Pubkey` | A 32-byte public key, identifies a wallet or account on Solana | Storing addresses in account structs | ANCHOR |
| `transfer` | Moves lamports from one account to another | Processing payments in a subscription program | ANCHOR |
| Discriminator | 8 bytes Anchor adds to every account to identify its type | Automatic, prevents account confusion attacks | ANCHOR |
| Space | The number of bytes to allocate when creating an account | `space = 8 + 32 + 32 + 1 + 8 + 1`, must be exact | ANCHOR |

*✅ Full at 22 terms.*

---

---

## Deck 9, Tuples

*Source: freeCodeCamp transcript section 03:31:35 Tuples*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Tuple | A group of values of different types bundled into one variable, written with parentheses | When you need to package a few related but differently-typed values together: `("Alice", 25, true)` | TUPLES |
| Compound type | A type that is made up of other types, tuples and arrays are both compound types | A category label that explains why tuples and arrays behave differently from scalar types like `i32` | , |
| Fixed-size | A tuple always holds exactly the number of elements declared, you cannot add or remove later | Rust knows the exact memory needed at compile time, so tuples live on the stack | , |
| Tuple type signature | The written description of what types a tuple holds, written in parentheses: `(u8, i16)` | Used when you need to tell Rust explicitly what types are inside the tuple | TUPLES |
| Zero-indexed | Tuple elements are counted from 0, not 1, the first is index 0, second is index 1 | Applies every time you access a tuple element with dot notation | TUPLES |
| Dot notation indexing | Accessing a specific element in a tuple by writing `.0`, `.1`, `.2` etc. | `my_tuple.0` gives the first element; `my_tuple.1` gives the second | TUPLES |
| Nested tuple | A tuple that contains another tuple as one of its elements | When you need a more complex structure without a full struct: `(u8, (i32, i32))` | TUPLES |
| 12-element print limit | Tuples with more than 12 elements cannot be printed with `{:?}` | A Rust quirk, if you hit a compiler error trying to print a long tuple, this is why | , |
| Destructuring | Pulling all values out of a tuple at once and assigning each to its own variable | `let (x, y, z) = my_tuple;`, when you want to work with the parts separately | TUPLES |
| Destructuring assignment | Destructuring into variables that already exist, omit the `let` keyword | `(a, b) = my_tuple;`, when the variables are declared `mut` and you want to refill them | , |
| Tuple as function argument | Passing a tuple as a single argument to a function | When a function logically needs multiple related values: `fn split(t: (u64, u64))` | , |
| Tuple as return value | A function returning multiple values packed into a tuple | When a function needs to give back more than one result: `-> (u64, u64)` | , |

---

## Deck 10, Flow Control

*Source: freeCodeCamp transcript section 04:21:32 Flow Control*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `else if` | A second (or third) condition to check when the first `if` was false | When you have more than two possible paths: `if ... else if ... else ...` | FLOW |
| `if` as expression | An `if/else` block can return a value and be assigned to a variable, both arms must return the same type | `let label = if score > 90 { "A" } else { "B" };`, already in Deck 1, reinforced here in loops context | FLOW |
| `for` loop | Repeats code for each item in an iterator or collection | `for name in &names { }`, the standard way to visit every element | FLOW |
| Range `..` | Generates a sequence from the start up to but NOT including the end | `1..10` gives 1 through 9, use when the last number should be excluded | FLOW |
| Inclusive range `..=` | Like `..` but the end number IS included | `1..=10` gives 1 through 10, use when the boundary itself must be covered | FLOW |
| Ownership in `for` loops | A `for` loop takes ownership of the collection it iterates, the collection is gone after the loop | Pass `&collection` to borrow instead: `for item in &my_vec { }` keeps `my_vec` usable after | , |
| `.iter()` | Converts a collection into an iterator so methods like `.enumerate()` can be chained | `names.iter().enumerate()`, required step before using iterator adapters on arrays | FLOW |
| `.enumerate()` | Wraps each element with its index, returning `(index, value)` tuples | `for (i, item) in items.iter().enumerate()`, when you need the position and the value together | FLOW |
| `while` loop | Repeats code as long as a condition stays true | When you don't know upfront how many times to loop, runs until the condition becomes false | FLOW |
| `loop` | An intentional infinite loop, runs forever until a `break` statement is hit | When you need full control over when to exit, especially when `break` returns a value | FLOW |
| `break` | Immediately exits the current loop | When a condition is met and you want to stop all remaining iterations right now | FLOW |
| `break` with value | In a `loop`, writing `break some_value` returns that value from the loop expression | `let result = loop { if done { break final_value; } };`, makes `loop` usable as an expression | , |
| `continue` | Skips the rest of the current iteration and jumps back to the top of the loop | `if amount == 0 { continue; }`, skips bad entries without stopping the whole loop | FLOW |
| Loop labels | A name given to a loop with a tick mark (`'outer:`) so `break 'outer` exits that specific loop | Required when you have nested loops and need to exit an outer loop from inside an inner one | FLOW |
| `match` | Compares a value against multiple patterns and runs the code for whichever one matches | Cleaner than a chain of `if/else if` when comparing against many specific values or enum variants | FLOW |
| `if let` | A one-pattern shortcut for `match`, handles one case and ignores everything else | `if let Some(val) = result { }`, when only one variant matters and a full `match` would be verbose | FLOW |
| Wildcard `_` (match) | A catch-all arm in `match` that matches anything not covered by earlier arms | `_ => println!("other")`, always include this to make a `match` exhaustive when not all cases are listed | FLOW |

*✅ Decks 9 and 10 added 2026-07-02, sourced from freeCodeCamp transcript.*

---

## Deck 11, Pattern Match

*Source: freeCodeCamp transcript section 04:44:43 Pattern Match*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `match` | A control-flow tool that compares a value against a list of patterns and runs the code for the first one that fits | `match coin { Coin::Penny => 1, Coin::Quarter => 25, _ => 0 }` | FLOW |
| Pattern | A description of what a value should look like, can be a literal, a variable name, a wildcard, or a struct shape | Written on the left side of each `=>` arm in a match block | FLOW |
| Match arm | One single case inside a `match` block, a pattern on the left, code to run on the right | `Coin::Penny => 1` is one arm | FLOW |
| Exhaustive matching | The rule that every possible value must be covered, the compiler enforces this | If you forget a variant, your code won't compile | FLOW |
| `match` as expression | The entire `match` block returns a value so you can assign it to a variable | `let binary: u8 = match flag { true => 1, false => 0 };` | , |
| OR pattern `\|` | Combines two patterns in one arm so either one triggers the same code | `Direction::South \| Direction::North => println!("vertical")` | , |
| Destructuring in match | Pulling data out of an enum variant right inside the match arm | `Message::Move { x, y } => println!("{} {}", x, y)` | ENUMS |
| `matches!` macro | Tests whether a value matches a pattern and returns `true` or `false` | `matches!(my_val, Some(x) if x > 5)`, useful inside filter conditions |, |
| `if let` | A shorter version of `match` when you only care about one pattern and want to ignore the rest | `if let Some(val) = config_max { println!("{}", val) }` | FLOW |
| Wildcard `_` | A catch-all arm in `match` that matches anything not covered by earlier arms | `_ => println!("other")`, always include to make a match exhaustive | FLOW |

---

## Deck 12, Methods & Associated Functions

*Source: freeCodeCamp transcript section 05:16:42 Methods & Associated Functions*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Method | A function attached to a specific type, always takes `self` as its first parameter, called with dot notation | `rect.area()`, the function belongs to the type and uses its data | STRUCTS |
| `&self` | A read-only reference to the instance, borrows without taking ownership | `fn area(&self) -> u32`, use when the method only needs to read fields | STRUCTS |
| `&mut self` | A mutable reference to the instance, lets the method change fields | `fn rename(&mut self, name: &str)`, the variable must also be `mut` | STRUCTS |
| `impl` block | The block where you write methods and associated functions for a type | `impl Rectangle { fn area(&self) -> u32 { self.width * self.height } }` | STRUCTS |
| Associated function | A function inside `impl` that does NOT take `self`, belongs to the type, not an instance | `Rectangle::new(30, 50)`, called with `::` directly on the type name | STRUCTS |
| `Self` (uppercase) | Inside an `impl` block, shorthand for the type being implemented | `fn new() -> Self { Self { color: "red" } }`, same as writing the type name | STRUCTS |
| Constructor pattern | The convention of writing an associated function called `new` that creates and returns an instance | `Rectangle::new(30, 50)`, Rust has no built-in `new` keyword, it's just a pattern | STRUCTS |
| `::` syntax | How you call an associated function | `String::new()`, `Vec::new()`, `Rectangle::new(5, 10)` | STRUCTS |

---

## Deck 13, Generics

*Source: freeCodeCamp transcript section 05:31:50 Generics*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Generic type parameter | A placeholder (usually `T`) that stands for "any type", filled in with a real type when the code is used | `fn sum<T>(a: T, b: T) -> T`, works with `i32`, `f64`, etc. without rewriting |, |
| `<T>` syntax | How you declare a generic type parameter, goes after the function name or struct name | `struct Point<T> { x: T, y: T }` |, |
| Monomorphization | What the compiler does behind the scenes, creates a separate copy of generic code for each concrete type used | You write one generic function; Rust generates a version for each type you actually call it with |, |
| Multiple generic parameters | When a type needs more than one placeholder, by convention `T`, `U`, `V` etc. | `struct Point<T, U> { x: T, y: U }`, lets `x` and `y` hold different types |, |
| Turbofish syntax | A way to explicitly tell the compiler which type to use for a generic when it can't figure it out | `generic_function::<char>(value)`, the `::<>` is nicknamed "turbofish" |, |
| Const generic | A generic parameter that is a constant value (like a number), lets array sizes be generic | `struct Array<T, const N: usize> { data: [T; N] }`, size `N` is set at compile time |, |
| Generic `impl` block | Putting `<T>` on an `impl` block so the methods inside also work generically | `impl<T> Point<T> { fn value(&self) -> &T { &self.val } }` |, |
| Concrete type specialization | Implementing a method only for one specific type, not all generics | `impl Point<f32> { fn distance(&self) -> f32 { ... } }`, only applies to `f32` points |, |

---

## Deck 14, Traits

*Source: freeCodeCamp transcript section 06:06:32 Traits*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Trait | A named set of method signatures that any type can implement, defines shared behavior | `trait Animal { fn name(&self) -> &str; }`, both `Dog` and `Cat` can implement it |, |
| Method signature | The function shape declared in a trait, name, parameters, return type, without the body | `fn summarize(&self) -> String;`, the implementing type must fill in the body |, |
| Implementing a trait | Writing the actual method bodies for a specific type to fulfill a trait's contract | `impl Animal for Dog { fn name(&self) -> &str { "Dog" } }` |, |
| Default implementation | A method body provided in the trait definition, any type gets it for free but can override it | Useful for shared logic: a `say_hi` method that says "Hi!" unless overridden |, |
| Derivable trait | A trait the Rust compiler can implement automatically using `#[derive(...)]` | `#[derive(Debug, Clone, PartialEq)]`, no manual code needed |, |
| Trait as parameter (`impl Trait`) | A way to write a function that accepts any type implementing a given trait | `fn notify(item: &impl Summary)`, works with any type that has `summarize` |, |
| Trait bound | The explicit version of `impl Trait` using generics | `fn notify<T: Summary>(item: &T)`, same as above, different syntax |, |
| `where` clause | A cleaner way to write multiple trait bounds, placed after the return type | `fn foo<T, U>(a: T, b: U) where T: Clone + Debug, U: PartialEq` |, |
| Returning `impl Trait` | Telling a function to return something that implements a trait without naming the exact type | `fn return_dog() -> impl Animal { Dog {} }` |, |
| `PartialEq` | A derivable trait that lets you compare two values with `==` and `!=` | `#[derive(PartialEq)]`, enables `if point_a == point_b` |, |
| `PartialOrd` | A derivable trait that lets you compare values with `<`, `>`, `<=`, `>=` | `#[derive(PartialOrd)]`, enables sorting and range comparisons |, |
| Operator overloading | Implementing a trait from `std::ops` to define what `+`, `*`, etc. mean for a custom type | Implementing `Add` means the `+` operator calls `.add()` on your type |, |

---

## Deck 15, Trait Objects

*Source: freeCodeCamp transcript section 06:47:15 Trait Objects*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Trait object | A pointer to any type that implements a given trait, the exact type is only known at runtime | `&dyn Animal` or `Box<dyn Animal>`, when a function might return a `Dog` or `Cat` |, |
| `dyn` keyword | Marks that you're using a trait object (dynamic dispatch) | `Box<dyn Animal>`, signals the method call will be resolved at runtime |, |
| Static dispatch | The compiler figures out at compile time exactly which method to call, generates specialized code | Used with generics: `fn call<T: Animal>(a: T)`, fast, zero overhead |, |
| Dynamic dispatch | The exact method to call is decided at runtime using a lookup table, more flexible, small speed cost | Used with `dyn`: `fn call(a: &dyn Animal)`, needed when the concrete type can't be known at compile time |, |
| Vtable | An internal table the compiler builds that maps trait methods to the actual code for a specific type | Created automatically, what makes `dyn` work; you never write it directly |, |
| `Box<T>` | A smart pointer that puts data on the heap and gives it a fixed-size owner on the stack | `Box::new(Dog {})`, used with trait objects to give them a known size: `Box<dyn Animal>` |, |
| Object-safe trait | A trait that can be used as a trait object, it cannot have methods that return `Self` or use generic parameters | If a trait method returns `Self`, you can't make a `dyn` trait object from it |, |

---

## Deck 16, String (Owned Type)

*Source: freeCodeCamp transcript section 07:39:31 String*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `String` vs `&str` | `String` is owned, heap-allocated, and growable; `&str` is a borrowed view that cannot be changed | `String` when you need to build or modify text; `&str` when you only need to read it | STRINGS |
| UTF-8 encoding | The format Rust uses to store all strings, each character can take 1 to 4 bytes | Important when slicing strings, you cannot index by character position, only by byte offset | STRINGS |
| `String` internals | A `String` is made of three parts: a pointer to the heap data, a length (bytes used), and a capacity (bytes reserved) | Explains why `String` can grow, if capacity is exceeded, Rust reallocates to a larger block | STRINGS |
| `String::from_utf8()` | Converts a `Vec<u8>` (raw bytes) into a `String`, returns a `Result` because the bytes might not be valid UTF-8 | `String::from_utf8(bytes_vec).unwrap()`, when you have raw bytes and need a string | STRINGS |
| Byte slicing | Taking a string slice using byte offsets, not character positions | `&s[0..5]` gives the first 5 bytes, can panic if a multi-byte character straddles the boundary | SLICES |
| `.chars()` | Returns an iterator over the Unicode characters in a string | `for c in s.chars()`, the safe way to loop over characters instead of indexing | STRINGS |
| Heap allocation (`String`) | When a `String` is created, the actual text data is stored on the heap | Every `String::from(...)` or `.to_string()` causes a heap allocation | OWNERSHIP |

---

## Deck 17, Vectors

*Source: freeCodeCamp transcript section 07:59:52 Vectors*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `Vec<T>` | A growable, heap-allocated list where all elements are the same type | `let mut v: Vec<i32> = Vec::new()`, when you need a resizable collection |, |
| `vec![]` macro | A shorthand to create a vector with initial values | `let v = vec![1, 2, 3]`, faster than creating an empty vec and pushing each value |, |
| `.push()` | Adds a value to the end of a vector | `v.push(4)`, vector must be declared `mut` |, |
| `.pop()` | Removes and returns the last element wrapped in `Option` | `v.pop()` returns `Some(4)` or `None` if empty |, |
| `.get(index)` | Returns a reference to an element wrapped in `Option`, safe, never panics | `v.get(2)` returns `Some(&val)` or `None`, use when the index might be out of range |, |
| Index panic | Accessing `v[10]` when index 10 doesn't exist crashes the program at runtime | Always prefer `.get()` when the index might be out of range |, |
| `.extend()` | Appends all elements from another collection into a vector | `v2.extend(&v1)`, copies all of v1's elements into v2 |, |
| `Vec::from()` | Creates a vector from an array | `Vec::from([1, 2, 3])`, converts a fixed-size array into a growable vector |, |
| `.iter()` | Returns an iterator that borrows each element, collection remains usable after | `for x in v.iter()`, use when you need the vector again after the loop |, |
| `.into_iter()` | Returns an iterator that takes ownership, the vector is consumed | `for x in v.into_iter()`, v cannot be used after this |, |
| `.collect()` | Gathers iterator results into a collection like a `Vec` | `let v2: Vec<i32> = some_iter.collect()`, must annotate the target type |, |
| Trait objects in Vec | Storing multiple types in one vector using `Box<dyn Trait>` | `let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Circle), Box::new(Square)]` |, |

---

## Deck 18, HashMaps

*Source: freeCodeCamp transcript section 08:29:00 HashMaps*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `HashMap<K, V>` | A data structure that stores key-value pairs, you look up a value by its key | `let mut scores: HashMap<String, i32> = HashMap::new()` |, |
| Key-value pair | An entry in a HashMap, the key is how you find it, the value is the data | `map.insert("Alice", 95)`, "Alice" is the key, 95 is the value |, |
| `.insert()` | Adds a key-value pair, if the key already exists, the old value is replaced | `map.insert("Bob", 88)` |, |
| `.get()` | Retrieves a value by key wrapped in `Option`, won't panic if the key doesn't exist | `map.get("Alice")` returns `Some(&95)` or `None` |, |
| Bracket indexing `map[key]` | Directly access a value by key, panics if the key doesn't exist | Use `.get()` for safety when the key might be absent |, |
| `.remove()` | Deletes a key-value pair from the HashMap | `map.remove("Daniel")`, the entry is gone and length decreases |, |
| `.contains_key()` | Checks if a key exists, returns `bool` | `if map.contains_key("Alice") { ... }` |, |
| Import requirement | `HashMap` is not in the prelude, you must import it | `use std::collections::HashMap;` at the top of your file |, |
| Unordered | HashMaps do not preserve insertion order, iterating gives entries in unpredictable order | When order matters, use a `BTreeMap` instead |, |
| Ownership in HashMap | Inserting an owned type (`String`) as a key moves ownership into the HashMap | `map.insert(string_var, 5)`, you can no longer use `string_var`; use `&str` to keep ownership |, |
| `HashMap::from()` | Creates a HashMap from an array of `(key, value)` tuples | `HashMap::from([("Alice", 95), ("Bob", 88)])` |, |

---

## Deck 19, Type Coercion

*Source: freeCodeCamp transcript section 08:52:45 Type Coercion*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Type casting | Converting a value from one type to another using the `as` keyword, always explicit, never automatic | `let x: i32 = 1000; let y = x as u8;` | TYPES |
| `as` keyword | The operator that performs type casting between primitive types | `3.14f32 as u8` gives `3`, the fractional part is truncated | VALUES |
| No implicit coercion | Rust never automatically converts between types, you must always be explicit | `let x: i32 = 5; let y: i64 = x;` is a compile error, write `x as i64` | , |
| Overflow wrapping | When casting a value too big for the target type, Rust wraps it around | `1000u32 as u8` gives `232`, because 1000 mod 256 = 232 | , |
| Truncation | When casting a float to an integer, everything after the decimal is dropped, not rounded | `97.8 as u8` gives `97` | , |
| Chained casting | Applying `as` multiple times in one expression | `97.8f32 as u8 as char`, first to `u8`, then to `char` gives `'a'` |, |
| ASCII value | The numeric code that represents a character | `'a' as u8` gives `97`; `97u8 as char` gives `'a'` | TYPES |
| Signed wrapping | Casting an out-of-range value to a signed type wraps through negative numbers | `-1i8 as u8` gives `255` |, |

---

## Deck 20, From & Into

*Source: freeCodeCamp transcript section 09:04:54 From & Into*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `From` trait | Defines how to create one type from another, implement it once and `Into` is automatically available | `impl From<i32> for Number { fn from(val: i32) -> Self { Number { value: val } } }` |, |
| `Into` trait | The mirror of `From`, automatically implemented for any type where `From` is implemented | If `Number` implements `From<i32>`, then `30i32.into()` returns a `Number` |, |
| `.from()` | The associated function on the target type that converts from another type | `Number::from(30)`, creates a `Number` with `value: 30` |, |
| `.into()` | A method called on the source type that converts it into the target type | `let n: Number = 30i32.into()`, same result as `Number::from(30)` |, |
| `From` for error conversion | Implementing `From` for a custom error type lets `?` auto-convert standard library errors | `impl From<io::Error> for CliError`, now `?` on `io::Error` inside a `CliError` function works automatically |, |
| `?` operator + `From` | When `?` is used on a `Result`, Rust automatically calls `From` to convert the error into your function's error type | Lets you use `?` without manually converting every error type |, |
| `.parse()` | Converts a string into another type, returns `Result` because it can fail | `"42".parse::<i32>()` returns `Ok(42)` or `Err(ParseIntError)` |, |

---

## Deck 21, Result

*Source: freeCodeCamp transcript section 09:44:56 Result*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `Result<T, E>` | An enum with two variants: `Ok(T)` for success and `Err(E)` for failure, the standard Rust error handling pattern | `fn parse_num(s: &str) -> Result<i32, ParseIntError>`, caller must handle both cases |, |
| `.unwrap()` | Extracts the value inside `Ok`, panics if it's `Err` | `result.unwrap()`, only safe when you're certain the operation succeeded |, |
| `.expect("msg")` | Same as `.unwrap()` but shows a custom message when it panics | `result.expect("Failed to parse number")`, better for debugging than bare unwrap |, |
| `?` operator | If `Ok`, unwraps the value; if `Err`, returns the error from the current function | `let n = some_result?;`, replaces a full `match` with one character |, |
| Error propagation | Returning an error up to the caller instead of handling it locally | When your function can't fix the error: `fn foo() -> Result<i32, E> { let x = bar()?; Ok(x) }` |, |
| `type` alias | Gives an existing type a shorter name, often used to avoid repeating long error types | `type MyResult = Result<i32, ParseIntError>`, write `MyResult` instead of the full type |, |
| `main` returning `Result` | You can make `main` return `Result<(), E>` to use `?` inside it | `fn main() -> Result<(), Box<dyn Error>> { let n: i32 = "42".parse()?; Ok(()) }` |, |
| `.map()` on Result | Transforms the `Ok` value if present, passes `Err` through unchanged | `result.map(\|n\| n * 2)`, lets you chain transformations without unwrapping |
| `.and_then()` on Result | Chains a second operation that also returns `Result`, short-circuits on the first `Err` | `result.and_then(\|n\| if n > 0 { Ok(n) } else { Err("negative") })` |

---

## Deck 22, Debug & Display

*Source: freeCodeCamp transcript section 11:08:28 Debug & Display*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| `Debug` trait | Lets you print a type using `{:?}`, meant for developers, not end users | `#[derive(Debug)]` on a struct, then `println!("{:?}", my_struct)` |, |
| `Display` trait | Lets you print a type using `{}`, meant for user-facing output, must be implemented manually | `impl fmt::Display for Point { fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result { write!(f, "({}, {})", self.x, self.y) } }` |, |
| `{:?}` placeholder | The format string placeholder for Debug output | `println!("{:?}", value)` |, |
| `{:#?}` pretty-print | Like `{:?}` but with indentation and line breaks, easier to read for nested types | `println!("{:#?}", my_struct)` |, |
| `{}` placeholder | The format string placeholder for Display output | `println!("{}", value)`, requires the type to implement `Display` |, |
| `write!` macro | Used inside `fmt` method implementations to write formatted text to the formatter | `write!(f, "x={}, y={}", self.x, self.y)`, builds the output string |, |
| `format!` macro | Works like `println!` but returns a `String` instead of printing | `let s = format!("Hello, {}!", name)`, store or pass the result |, |
| `eprint!` / `eprintln!` | Like `print!` / `println!` but output to standard error | `eprintln!("Error: {}", e)`, useful for logging errors separately from normal output |, |

---

## Deck 23, Lifetimes

*Source: freeCodeCamp transcript section 11:30:13 Lifetimes*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Lifetime | How long a reference is valid, every reference has one, tracked automatically most of the time | You only write lifetimes manually when the compiler can't figure out how long a reference must stay valid |, |
| Lifetime annotation | A label you write to tell the compiler how long a reference must stay alive | `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`, `'a` says all three must live at least as long as `'a` |, |
| `'a` syntax | How lifetime parameters are written, a tick followed by a lowercase name | By convention the first is `'a`, then `'b` etc., just like generic type parameters |, |
| Borrow checker | The part of the Rust compiler that verifies all lifetimes and ownership rules before compiling | Prevents use-after-free bugs by refusing to compile code where a reference outlives the value it points to |, |
| Dangling reference | A reference that points to memory that no longer exists | Rust's borrow checker prevents these entirely, the code won't compile |, |
| Lifetime elision | The compiler's ability to infer lifetimes automatically so you don't have to write them | In most simple cases, one input reference, or methods with `&self`, no annotations needed |, |
| Elision rule 1 | Each input reference gets its own lifetime automatically | `fn foo(x: &str)` becomes `fn foo<'a>(x: &'a str)` behind the scenes |, |
| Elision rule 2 | If there is exactly one input reference, the output reference gets the same lifetime | `fn first_word(s: &str) -> &str`, the returned reference must come from `s` |, |
| Elision rule 3 | If one parameter is `&self` or `&mut self`, all output references get the same lifetime as `self` | Methods rarely need lifetime annotations because of this rule |, |
| Struct lifetime annotation | When a struct holds a reference, you must annotate the lifetime | `struct Important<'a> { part: &'a str }`, the string `part` points to must outlive the struct |, |
| `'static` lifetime | A lifetime meaning "lives for the entire program", string literals always have this | `let s: &'static str = "hello"`, the text is baked into the binary |, |

---

## Deck 24, Closures

*Source: freeCodeCamp transcript section 12:38:53 Closures*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Closure | An anonymous function that can capture variables from the surrounding scope | `let add = \|x\| x + 1;`, defined inline and can use variables from outside |
| Capturing | When a closure uses a variable from the scope it was defined in | `let offset = 5; let add_offset = \|x\| x + offset;`, `offset` is captured |
| `\|args\|` syntax | How you write a closure, vertical bars around the parameter list, followed by the body | `\|x, y\| x + y`, no `fn` keyword, no name required |
| Type inference in closures | Unlike regular functions, closures don't require type annotations | `\|x\| x + 1` works without writing `\|x: i32\| -> i32 { x + 1 }` |
| `move` keyword | Forces the closure to take ownership of captured variables instead of borrowing | `let print = move \|\| println!("{}", color);`, needed when returning a closure or spawning threads |
| `Fn` trait | For closures that only read captured values, can be called any number of times | `fn call<F: Fn()>(f: F) { f(); f(); }`, the closure just reads data |, |
| `FnMut` trait | For closures that modify captured values, can be called more than once | `fn apply<F: FnMut()>(mut f: F) { f(); }`, the closure mutates something |, |
| `FnOnce` trait | For closures that take ownership of captured values, can only be called once | Use when the closure drops or returns a captured value |, |
| Least restrictive capture | The compiler uses the weakest capture mode that works, borrows before mutable borrows, mutable borrows before ownership | If you just read a variable, Rust borrows it; only moves if the closure drops or returns it |, |
| Closure as function argument | A closure can be passed to a function like any other value | `v.iter().filter(\|x\| **x > 3)`, `filter` takes a closure to decide which elements to keep |
| Returning a closure | A function can return a closure using `impl Fn(...)` or `Box<dyn Fn(...)>` | `fn make_adder(n: i32) -> impl Fn(i32) -> i32 { move \|x\| x + n }` |
| Functions as closures | Regular named functions also implement the `Fn` traits and can be passed anywhere a closure is expected | `call_me(my_function)`, no difference from passing a closure if signatures match |, |

---

## Deck 25, Iterators

*Source: freeCodeCamp transcript section 13:30:08 Iterators*

| Term | What it is | When it's used | Flashcard Deck |
|---|---|---|---|
| Iterator | Any value that knows how to step through a sequence of items one at a time, implements the `Iterator` trait | Anything you use in a `for` loop is an iterator behind the scenes |, |
| `Iterator` trait | The standard library trait that defines a `next()` method | `impl Iterator for Counter { type Item = u32; fn next(&mut self) -> Option<u32> { ... } }` |, |
| `next()` method | Returns the next item wrapped in `Some`, or `None` when done | Called automatically by `for` loops; you can also call it manually |, |
| Lazy evaluation | Iterators don't do any work until you ask for values | `v.iter().map(...)` does nothing until you add `.collect()` or another consuming method |, |
| `.iter()` | Yields immutable references, collection is still usable afterward | `for x in v.iter()`, v remains accessible after the loop |, |
| `.into_iter()` | Takes ownership of each element, the collection is consumed | Used by `for` loops by default; the original collection is gone after |, |
| `.iter_mut()` | Yields mutable references, lets you modify elements in place | `for x in v.iter_mut() { *x += 1; }` |, |
| Consuming adapter | An iterator method that calls `next()` internally and produces a final result, uses up the iterator | `.sum()`, `.count()`, `.collect()`, after calling these, the iterator is done |, |
| `.sum()` | Adds up all items in the iterator | `let total: i32 = v.iter().sum()` |, |
| `.collect()` | Gathers all iterator results into a collection | `let v2: Vec<i32> = some_iter.collect()`, must annotate the target type |, |
| Iterator adapter | A method that transforms one iterator into another, stays lazy until consumed | `.map()`, `.filter()`, `.enumerate()`, chainable |, |
| `.map()` | Applies a closure to every element and produces a new iterator with the results | `v.iter().map(\|x\| x + 1).collect::<Vec<_>>()` |
| `.filter()` | Keeps only elements where the closure returns `true` | `v.iter().filter(\|x\| **x > 3).collect::<Vec<_>>()` |
| Range as iterator | A range like `0..100` is itself an iterator | `for n in 0..100 { v.push(n); }`, generates numbers 0 through 99 |, |
| Associated type `Item` | Inside the `Iterator` trait, `Item` is the type the iterator produces | When implementing `Iterator`, declare `type Item = SomeType;` to define what `next()` returns |, |
| Custom iterator | You can implement `Iterator` on your own struct to make it iterable | `impl Iterator for MyStruct { type Item = u32; fn next(&mut self) -> Option<u32> { ... } }` |, |

*✅ Decks 9–25 added 2026-07-02, all sourced from freeCodeCamp transcript.*
*Decks 3 and 4 (Ownership + Borrowing) were originally pending Kimi extract, now covered in this file.*
