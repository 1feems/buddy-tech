# Study Guide — Lesson 2: Functions

> Use this after watching Trevor Sullivan's "Rust Functions and Modules" (functions section), reading the synthesis, and reviewing the post-lesson Q&A.
> Goal: remember the lesson, understand confusing parts, and practice the core skills.

---

## 1. Lesson Recap

- Functions are defined with `fn`, a name, typed parameters, and an optional return type
- Every parameter needs a name and a type: `first: &str`
- The `->` arrow declares what type the function gives back
- `format!` builds a new `String` from a template — it does not print, it returns
- `return` sends a value back to the caller
- Capturing a return value: `let result = my_function(args);`
- Rust warns if a function is never called — `#[allow(dead_code)]` silences that warning during development
- In Anchor, every instruction handler is a function with typed parameters and a return type

---

## 2. Terms To Know

| Term | What it means | When you would use it | Why it matters |
|---|---|---|---|
| `fn` | Starts a function definition | Every function you write | Nothing is a function without it |
| Function | Named block of code with typed inputs and optional output | Any time you want reusable logic | Avoids repeating the same code everywhere |
| Parameter | Typed input slot in the definition: `name: &str` | When declaring what a function accepts | Rust needs the type declared — no guessing |
| Argument | The actual value passed in a call: `"Shane"` | When calling a function | What the caller provides for each parameter |
| `->` | Arrow separating parameters from return type | When a function returns something | Tells Rust and the reader what comes back |
| Return type | The type of value a function sends back | After `->` in the signature | If you declare it, you must return it |
| `return` | Sends a value back and exits the function | Last action in a function with a return value | Makes the return explicit and clear |
| `String` | Owned text — what `format!` gives back | When combining text into a new value | Different from `&str` — it is owned, not borrowed |
| `&str` | Borrowed text — typical parameter type for text | When a function reads text but does not own it | Lighter than `String` for inputs |
| `format!` | Macro that builds a `String` from a template | When you need text as a value, not printed | Like `println!` but gives back instead of printing |
| `#[allow(dead_code)]` | Suppress unused function warnings | During development | Stops Rust warning about functions not yet called |
| Attribute | A tag above an item that changes compiler behavior | `#[allow(dead_code)]`, `#[derive(...)]` | Controls how Rust processes the item below |

---

## 3. Big Idea

Functions let Rust know what a block of code expects and what it produces — before it runs.

When you write `fn get_full_name(first: &str, last: &str) -> String`, Rust now knows:
- This function exists and can be called
- It needs two pieces of text
- It will give back a full `String`

Rust checks every call against that contract at compile time. Wrong number of arguments? Error. Wrong type? Error. Caller expects a `String` but function returns nothing? Error.

**Memory hook:** A function signature is a contract. Rust enforces it before the program ever runs.

---

## 4. Key Concepts

| Concept | Plain-English explanation | Example | Remember |
|---|---|---|---|
| `fn` | Defines a function | `fn greet() {}` | You cannot call it without defining it |
| Typed parameters | Each input declares its type | `name: &str` | Rust does not infer parameter types |
| `-> ReturnType` | What comes back | `-> String` | Only write it if the function returns something |
| `return value;` | Sends value back | `return full_name;` | Exit point for functions with return types |
| `format!` | Builds a String | `format!("{} {}", a, b)` | Returns the text, does not print it |
| Calling a function | `name(args)` | `get_full_name("A", "B")` | Arguments match parameter types in order |
| Capturing return value | `let x = fn_call()` | `let result = get_full_name("A", "B")` | Without `let`, the return value is discarded |

---

## 5. How To Choose

| If you need... | Use... | Why |
|---|---|---|
| A reusable block of logic | A function | Define once, call anywhere |
| Text combined from multiple pieces | `format!` | Gives back a new `String` |
| Logic that produces a value | Add `-> Type` and `return` | Declares what comes back, enforced by compiler |
| Logic that does work but returns nothing | No `-> Type` | Returns `()` (unit type) automatically |
| Suppress "unused function" warning during development | `#[allow(dead_code)]` | Tells Rust you know it is not called yet |
| Shared validation logic in multiple instructions | A helper function | Avoids duplicating the same check |

---

## 6. Common Confusions

| Confusion | Clear answer | Quick example |
|---|---|---|
| What is the difference between a parameter and an argument? | Parameter = slot in the definition. Argument = value you pass in the call. | `fn add(x: u64)` — `x` is a parameter. `add(5)` — `5` is the argument. |
| Why `-> String` not `-> &str` for `format!`? | `format!` creates a brand new `String`. It is not borrowing existing text. | `let s = format!("{} {}", a, b);` — `s` is an owned `String`. |
| What happens if I don't capture the return value? | The function still runs, but the return value is thrown away. | `get_full_name("A", "B");` — runs, result discarded. Use `let result = ...` to keep it. |
| When do I use `format!` vs `println!`? | `format!` when you need the text as a value. `println!` when you just want to display it. | `let msg = format!("Error: {}", code);` vs `println!("Done!");` |
| Why does Rust warn about unused functions? | Rust tries to catch dead code — code that was written but never runs. | If you define `fn cleanup()` but never call it, Rust warns. |
| Do I need `->` if my function does not return anything? | No. Omitting `->` means the function returns `()` automatically. | `fn log_message(msg: &str) { println!("{}", msg); }` |

---

## 7. Beginner Traps

| Trap | What goes wrong | How to avoid it |
|---|---|---|
| Forgetting to declare the return type | Rust does not infer it — compiler error or wrong behavior | Always write `-> Type` if the function gives something back |
| Using `println!` when you need `format!` | `println!` returns `()`, not a `String` — type mismatch error | Use `format!` when you need the result as a value |
| Calling a function without capturing the return value | Logic ran but result is gone | `let result = my_fn(...)` — always capture if you need it |
| Writing parameters without types | Rust requires types on every parameter — compile error | Write `name: &str`, not just `name` |
| Leaving `#[allow(dead_code)]` in production | Dead code stays in the codebase forever | It is a development tool — remove it before merging |
| Passing a `String` where `&str` is expected | Type mismatch — compiler error | Pass `&my_string` (a reference) or change the parameter type |

---

## 8. Compiler Errors As Clues

| Error or warning | What it means | What to check |
|---|---|---|
| `function is never used` | You defined a function but never called it | Call it or add `#[allow(dead_code)]` during development |
| `mismatched types: expected 'String', found '&str'` | Return type says `String` but you returned a `&str` | Use `format!` or `.to_string()` to convert |
| `expected N arguments, found M` | Call has wrong number of arguments | Count the parameters in the function definition |
| `expected type, found end of file` | Missing a type annotation | Check parameter list for incomplete declarations |
| `unused variable` | You captured a return value but never used it | Use it in a `println!` or computation, or remove the capture |
| `cannot return reference to local variable` | You tried to return a reference to something created in the function body | Return an owned value (`String`) instead of a reference |

---

## 9. Practice

### Practice 1 — Read the Signature

**Prompt:** What does this function accept and what does it give back?

```rust
fn compute_fee(amount: u64, basis_points: u64) -> u64
```

**Check:**
- Accepts two `u64` values: `amount` and `basis_points`
- Gives back one `u64` value — the computed fee

### Practice 2 — Call the Function Correctly

**Prompt:** What is wrong with this call?

```rust
fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

fn main() {
    let msg = greet();
    println!("{}", msg);
}
```

**Check:**
```rust
let msg = greet("Alice");
```
`greet` requires one argument — `name: &str`. The call was missing it.

### Practice 3 — `format!` vs `println!`

**Prompt:** Fix the code so it compiles.

```rust
fn make_greeting(name: &str) -> String {
    println!("Hello, {}!", name)
}
```

**Check:**
```rust
fn make_greeting(name: &str) -> String {
    format!("Hello, {}!", name)
}
```
`println!` returns `()`, not a `String`. Use `format!` when you need the text as a value.

### Practice 4 — Write a Function

**Prompt:** Write a function called `add_lamports` that takes `balance: u64` and `amount: u64` and returns their sum as `u64`.

**Check:**
```rust
fn add_lamports(balance: u64, amount: u64) -> u64 {
    return balance + amount;
}
```

---

## 10. Tiny Drills

Short repetitions. These should take 1-3 minutes each.

- Read this signature: `fn transfer(from: &str, to: &str, amount: u64) -> bool` — name the parameters and return type
- Say what this does: `let name = get_full_name("Trevor", "Sullivan");`
- Explain why: `format!("{}", x)` gives a `String` but `println!("{}", x)` gives `()`
- Add `mut` where needed: a function that takes `balance: u64` and returns `balance + 1000`
- Spot the bug: `fn greet(name) -> String { format!("Hi, {}!", name) }` — what is missing?
- Name the difference: parameter vs argument in `fn add(x: u64)` called as `add(500)`

---

## 11. Active Recall

Answer without looking:

1. What keyword starts every function definition in Rust?
2. What does `->` mean in a function signature?
3. What is the difference between a parameter and an argument?
4. What does `format!` do that `println!` does not?
5. What type does `format!` return?
6. What does `return` do?
7. What happens if you call a function but do not capture its return value?
8. What does `#[allow(dead_code)]` do and when should you remove it?
9. Why do parameter types need to be declared explicitly?
10. Why do Solana instruction handlers have the same structure as functions?

---

## 12. Relevance To Solana & Blockchain

| Lesson idea | Where it appears in Solana/blockchain | Why it matters |
|---|---|---|
| `fn` and typed parameters | Every Anchor instruction handler: `pub fn transfer(ctx: Context<Transfer>, amount: u64)` | Instruction data is typed — wrong types are rejected at compile time |
| `-> Result<()>` return type | Every Anchor instruction returns `Result<()>` | Programs either succeed (Ok) or return an error — functions make this contract explicit |
| Helper functions | Validation and fee logic shared across instructions | One source of truth — fix the helper once, fix every instruction |
| CPIs (cross-program invocations) | Calling the Token Program or System Program from your program | CPIs are function calls — same concept crossing program boundaries |
| `format!` | Error messages and logging in Anchor programs | Build descriptive error messages before returning them |

**Memory hook:** Every Solana instruction is a function. Learning to write functions is learning to write instructions.

---

## 13. Relevance To AI Agents

| Lesson idea | Where it appears in AI agents | Why it matters |
|---|---|---|
| Function with typed parameters | Tool definitions in agent frameworks (name, inputs, output schema) | Tools are functions — typed inputs prevent agents from calling tools wrong |
| Return type | Tool output schema | Agents rely on predictable output types to chain tool calls |
| Helper functions | Shared validation before any tool executes | Centralised checks rather than repeating logic in each tool handler |
| `format!` | Building prompts dynamically in code | Combine template text with runtime values to form tool inputs |
| `#[allow(dead_code)]` analogy | Stub tools added before they're ready | Register tools early, mark them inactive — same development pattern |

**Memory hook:** In agent code, a tool is a function with a contract. The contract tells the agent what to pass in and what it gets back.

---

## 14. Transcript Coverage Check

| Transcript topic | Covered? | Where |
|---|---|---|
| `fn` keyword | Yes | Syntax, key concepts |
| Typed parameters | Yes | Key terms, syntax |
| Return type with `->` | Yes | Key terms, syntax, big idea |
| `format!` macro | Yes | Key terms, confusions, practice |
| `return` keyword | Yes | Key terms, syntax |
| Calling a function | Yes | Worked example 3 |
| Capturing return value with `let` | Yes | Worked example 3, confusions |
| `#[allow(dead_code)]` | Yes | Key terms, beginner traps |
| Inner vs outer attributes | Yes | Synthesis example 4 |
| `String` vs `&str` | Yes | Key terms, confusions, beginner traps |

---

## 15. Final Study Checklist

- [ ] I know the main idea
- [ ] I know the key terms
- [ ] I can write a function with typed parameters and a return type
- [ ] I understand the common confusions
- [ ] I can avoid the beginner traps
- [ ] I can read the compiler errors as clues
- [ ] I completed the practice
- [ ] I can explain the Solana/blockchain relevance
- [ ] I can explain the AI agent relevance
