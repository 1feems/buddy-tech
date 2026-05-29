# Session 3 — Ownership, Borrowing & Memory — Synthesis

**Course:** Rust School
**Session:** 3
**Recording:** [Google Drive](https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing)
**Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-3-ownership-borrowing-lifetimes.txt`
**Added:** 2026-05-29

---

## 1. Overview

What was covered in plain language.

- Stack vs heap: simple values (integers, booleans) live on the stack. Strings and structs live on the heap because their size can change. Rust tracks exactly when to free heap memory — no garbage collector needed
- Move vs copy: stack types are copied when assigned. Heap types like `String` are **moved** — after the move, the original is gone
- Clone: if you need both copies of a heap value, call `.clone()` — it makes a full deep copy, but it is expensive
- Ownership rule: every value has exactly one owner. When the owner goes out of scope, the value is dropped and memory is freed
- Borrowing with `&`: lets a function use a value without taking ownership. The original stays valid. Many immutable borrows allowed at once
- Mutable borrowing with `&mut`: lets a function modify the value. Only one mutable borrow allowed at a time — no immutable borrows at the same time
- Dangling references are a compile error in Rust. You cannot return a reference to a value that gets dropped when the function ends

**Homework assigned:** Safe Data Transfer Program — pass a name and message between functions using references. Challenge exercises: try two mutable borrows, try returning a `&str` from a local variable, refactor to pass by value and see what changes.

---

## 2. Why This Matters

Memory management is the source of a huge category of bugs in systems programming — crashes, security holes, and data corruption. Other languages solve this by either making you manage it manually (and get it wrong) or using a garbage collector (and paying a performance cost). Rust does neither. Understanding ownership means you can read any Rust code and know exactly how long data lives, who controls it, and when it will be freed — without guessing.

---

## 3. What You Need Before Starting

- Session 2: variables (`let`, `mut`), basic data types (`i32`, `String`), and functions. You need to know what a `String` is before understanding why it moves.

---

## 4. Key Terms

| Term | Meaning |
|---|---|
| Stack | Fast memory for values with a known size at compile time. Automatically cleaned up when a function ends |
| Heap | Flexible memory for values that can grow at runtime. Requires careful management |
| Ownership | Rust's rule: every value has exactly one owner. When the owner is done, the value is dropped |
| Move | When a heap value is assigned to a new variable, ownership transfers. The original is invalidated |
| Copy | When a stack value is assigned to a new variable, a full copy is made. Both remain valid |
| Clone | Explicitly making a full deep copy of a heap value. Expensive, but keeps both copies valid |
| Reference (`&`) | A way to borrow a value without taking ownership. Read-only. Many can exist at once |
| Mutable reference (`&mut`) | A borrow that allows modifying the value. Only one allowed at a time. No other borrows during |
| Scope | The region of code where a variable is valid, defined by `{ }` curly braces |
| Dangling reference | A reference to a value that has already been dropped. Rust refuses to compile this |
| Ampersand | The `&` symbol. Signals that you are borrowing, not taking |

---

## 5. Summary

The session opened with a question: how does Rust manage memory without a garbage collector? The instructor set up the answer with a mental model — two places values can live. The stack is fast and automatic. It holds values whose size is known at compile time: integers, booleans, characters. When a function ends, its stack is cleaned up instantly. The heap is for values whose size can grow at runtime — like a `String` that starts as a few characters and gets longer. The instructor compared the stack to a restaurant counter (fast, small, known size) and the heap to a storeroom (more space, slower to access, needs explicit management).

With that foundation in place, the instructor introduced ownership — Rust's core rule. Every value has exactly one owner. When the owner goes out of scope, the value is dropped and the memory is freed. This is what replaces the garbage collector: no runtime scanning, just a compile-time rule. The consequence is the move: when you assign a heap-allocated value like a `String` to a new variable, the original is invalidated. Rust prevents two variables from pointing at the same heap memory simultaneously because freeing it twice would be a bug. Stack types like integers are not moved — they are cheap to copy, so Rust just copies them.

The practical tool for working around moves is borrowing. Instead of giving a function ownership of a value, you lend it — pass `&value` — and ownership stays with the original variable. The function can read the data; the original remains valid after the call returns. The instructor showed this with a safe data transfer example: passing the same name to two functions back-to-back using `&name` instead of `name`. Mutable borrows (`&mut`) let a function modify the data, but Rust enforces a hard rule: only one mutable borrow can exist at a time, and no immutable borrows can exist at the same time as a mutable borrow.

The session closed with dangling references — what happens when you try to return a reference to a local variable that gets dropped when the function ends. Rust refuses to compile it. The correct pattern: return the value itself instead of a reference, and let ownership transfer to the caller.

---

## 6. Worked Examples, Step by Step

### Example: Copy vs Move

**What the instructor typed:**

```rust
let x = 5;
let y = x;
println!("x = {}, y = {}", x, y);  // both valid — copied

let s1 = String::from("hello");
let s2 = s1;
println!("{}", s1);  // ❌ error: s1 was moved into s2
```

**What each part does:**

- `let x = 5` — `x` is an `i32`, stored on the stack
- `let y = x` — a copy of `5` is made. Both `x` and `y` are valid
- `let s1 = String::from("hello")` — `s1` owns the string on the heap
- `let s2 = s1` — ownership of the string moves to `s2`. `s1` is now invalid
- `println!("{}", s1)` — compiler error: value borrowed after move

**What happened when it ran:** Compiler rejected the code at the `println!` line, with `value borrowed here after moved`.

**Why the instructor showed this:** To prove that the same-looking assignment (`=`) behaves differently depending on whether the type lives on the stack or the heap.

---

### Example: Borrowing with `&`

**What the instructor typed:**

```rust
fn calculate_length(s: &String) -> usize {
    s.len()
}

let s = String::from("hello");
let len = calculate_length(&s);
println!("s = {}, length = {}", s, len);  // s is still valid
```

**What each part does:**

- `&String` in the parameter — the function borrows `s`, not owns it
- `&s` in the call — pass a reference, not the value itself
- After the call — `s` is still valid because ownership was never transferred

**What happened when it ran:** Printed the string and its length. `s` was usable after the call.

**Why the instructor showed this:** The practical solution to moves — lend a value instead of giving it away.

---

### Example: Dangling Reference (compile error)

**What the instructor showed:**

```rust
// ❌ This does not compile
fn dangle() -> &String {
    let s = String::from("hello");
    &s  // s gets dropped when the function ends — reference would point to nothing
}

// ✅ Return the value instead
fn no_dangle() -> String {
    let s = String::from("hello");
    s  // ownership transfers to the caller
}
```

**Why the instructor showed this:** To show that Rust prevents a common C/C++ bug — returning a pointer to memory that has already been freed.

---

## 7. Key Concepts Covered

### Stack vs heap

The stack holds values whose size is known at compile time: `i32`, `bool`, `char`. Fast to access, automatically cleaned up. The heap holds values that can grow: `String`, `Vec`, structs. Requires a pointer on the stack to track where the data lives.

### The ownership rule

Every value has one owner. When the owner goes out of scope, the value is dropped. No garbage collector. No manual free. The compiler enforces it.

### Move vs copy

Heap types like `String` move when assigned. After the move, the original is invalid. Stack types like `i32` copy automatically — both copies are valid. Copying heap data is intentionally not automatic because it would be slow for large values.

### Borrowing with `&`

Pass `&value` to lend a reference without moving. Many immutable borrows can exist at once. The borrowed value is read-only.

### Mutable borrowing with `&mut`

Pass `&mut value` to lend with write permission. Only one mutable reference can exist at a time. No immutable references can exist during a mutable borrow. Both the variable and the parameter must be declared `mut`.

---

## 8. Common Confusions

- **"Why can't I use `s1` after `let s2 = s1`?"** — `String` is a heap type. Assignment moves ownership to `s2`. `s1` is gone. Use `&s1` to borrow instead, or `.clone()` if you need both.
- **"Can I have two mutable references?"** — No. Only one mutable reference allowed at a time. This prevents data races.
- **"What is the difference between `String` and `&str`?"** — `String` is owned heap data. `&str` is a borrowed reference to text. For function parameters that just need to read text, `&str` is more flexible.
- **"Why can't I return a reference to a local variable?"** — The local variable is dropped when the function ends. The reference would point to freed memory. Return the value itself instead.

---

## 9. Q&A

**Q: (From the recording) In Java, objects are created on the heap. In Rust, when should I use `Box`? If I can access stack memory, why manually allocate to the heap?**

A: The instructor noted this would be covered later. Short answer: `Box` forces a value onto the heap, which is useful when you need a fixed-size pointer to something whose size is unknown at compile time (like a recursive type). For most beginner programs, heap allocation happens automatically when you use `String`, `Vec`, and structs. You do not need `Box` for everyday code.

---

## 10. Try This Before Moving On

1. Write a function that takes a `String` by move. Call it and then try to use the original — what error do you get?
2. Rewrite that function to take `&String` instead. Does the original stay valid now?
3. Add a mutable reference — try to add text to a string inside a function using `&mut String`. What does the variable declaration need?

---

## 11. Connections

- **Homework:** Safe Data Transfer Program — pass `name` and `message` between functions using `&` references
- **Next session:** Session 4 covers collections (`Vec`, `HashMap`), `Option`, and `Result` — all of which involve ownership and borrowing in practice

---

## 12. On-Chain Agent Payment Connection

Solana instruction handlers receive accounts as mutable references (`&mut`). The single mutable reference rule — which you practiced in the homework — means two parts of a program cannot accidentally write to the same account at the same time. Ownership is what makes Solana programs safe with financial data. Every account you pass as `writable` in a Solana transaction is a mutable borrow at the program level.

---

## 13. Source

- **Recording:** [Google Drive](https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing)
- **Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-3-ownership-borrowing-lifetimes.txt`
- **Course:** Rust School
- **Session:** 3
