# Lesson 5: Rust Ownership and Borrowing

> **Course:** Learning Rust for Solana
> **Concept:** Rust tracks who owns every value — and that tracking is why your programs are memory-safe without a garbage collector
> **Builds on:** Functions (Lesson 2), Data Types (Lesson 1)

---

## What This Is

**Ownership** is Rust's answer to a problem every programming language has: how do you manage memory safely?

Most languages solve this with a garbage collector — a background process that periodically sweeps up values that are no longer used. It works, but it has a cost: your program pauses while the garbage is collected, and you have no control over when that happens.

Rust does something different. Instead of cleaning up at runtime, Rust tracks ownership at compile time. The compiler — not a background process — knows exactly when every value will be used and when it can be freed. No pauses. No cost. And the compiler will stop you from making the mistake before your program ever runs.

**Borrowing** is how you share a value without handing over ownership. You lend the value out for a moment, use it, and ownership stays where it was.

---

## Why Practitioners Use It

Every Solana program built with Anchor works with accounts — and accounts are always passed in as references. You borrow them. You do not own them. Understanding ownership and borrowing is the difference between reading Anchor code and writing it.

When you mark an account as `#[account(mut)]` in Anchor, you are requesting a mutable borrow — you want write access. If you forget `mut`, Anchor rejects your attempt to change the account's state. The compiler enforces this, not a runtime error.

**What goes wrong without ownership:**
- Two functions modify the same account at the same time — corrupted state
- A reference to freed memory is used — crash or security hole
- A value is used after it was already moved somewhere else — undefined behavior

Rust's ownership model makes all three impossible at compile time.

---

## Mental Model

> **Think of it like:** Signing out a library book.

When you check out a book, you own it. No one else can check it out. When you return it, ownership goes back to the library.

If you just want to read a book at the library without taking it, you borrow it. You can look at it. You cannot take it home. Multiple people can read the same book at the same table at the same time — as long as no one is writing in it.

If someone wants to mark up the book (mutable borrow), they have to be alone with it. No one else can read or write while the edits happen.

Rust enforces these rules before your program runs. Not after.

---

## The Concept

### Key Terms

| Term | What it means | When you use it |
|---|---|---|
| **Owner** | The variable responsible for a value — when it goes out of scope, the value is freed | Always — every value has one |
| **Move** | Transferring ownership from one variable to another — the original can no longer be used | When passing a `String` or `Vec` to a function |
| **Copy** | Duplicating a value so both the original and the new variable are valid | With integers, booleans, floats — they copy automatically |
| **Borrow** `&T` | A read-only reference — you can look but not change | When a function only needs to read a value |
| **Mutable borrow** `&mut T` | A read-write reference — you can change the value | When a function needs to modify a value |
| **Lifetime** | How long a reference stays valid — compiler tracks this automatically | You read lifetimes in Anchor; rarely write them yourself |
| **Scope** | The block of code where a variable lives — between `{` and `}` | Determines when values are dropped |

---

### The Three Ownership Rules

Rust's entire system comes down to three rules:

1. Every value has exactly one owner
2. There can only be one owner at a time
3. When the owner goes out of scope, the value is dropped

```rust
let s1 = String::from("hello");  // s1 is the owner
let s2 = s1;                     // ownership moves to s2 — s1 is no longer valid

println!("{}", s2);   // fine — s2 owns the string
println!("{}", s1);   // COMPILER ERROR — s1 was moved
```

The compiler sees the error before the program runs. No guessing at runtime.

---

### Move vs Copy

Not every type follows the move rule. Simple types — integers, booleans, floats — are **copied** instead of moved. Both variables are valid after the assignment.

```rust
let x = 5;
let y = x;          // x is copied — both x and y are valid

println!("{}", x);  // fine
println!("{}", y);  // fine
```

Heap-allocated types like `String` and `Vec` are **moved**, not copied. The data lives on the heap, and moving it is just updating a pointer — it is fast. Rust does not silently make a full copy of the data.

If you need a full copy, call `.clone()`:
```rust
let s1 = String::from("hello");
let s2 = s1.clone();    // s2 is a full copy — s1 is still valid

println!("{} {}", s1, s2);    // both fine
```

Use `.clone()` only when you actually need two separate values. It is slower than a move.

---

### Borrowing — Using a Value Without Taking It

A reference lets you use a value without taking ownership. The function borrows it, does its work, and returns it.

```rust
fn print_length(s: &String) {
    println!("Length: {}", s.len());
    // s is a reference — the function does not own the String
}

let s1 = String::from("hello");
print_length(&s1);              // pass a reference with &
println!("{}", s1);             // s1 is still valid — it was never moved
```

The `&` before `String` means "a reference to a String." The function can read `s` but not change it.

---

### Mutable Borrowing — Using and Changing a Value

To modify a borrowed value, the reference must be mutable:

```rust
fn add_greeting(s: &mut String) {
    s.push_str(", world");
}

let mut s = String::from("hello");
add_greeting(&mut s);
println!("{}", s);    // "hello, world"
```

Two requirements:
- The variable must be declared `mut`
- The reference must be declared `&mut`

Both sides have to agree that mutation is happening.

---

### The Borrowing Rules

Rust enforces two rules about references:

**Rule 1:** You can have as many read-only references as you want at the same time.
```rust
let s = String::from("hello");
let r1 = &s;
let r2 = &s;
let r3 = &s;
println!("{} {} {}", r1, r2, r3);    // all fine — all read-only
```

**Rule 2:** You can have only one mutable reference at a time — and no read references while it is active.
```rust
let mut s = String::from("hello");
let r1 = &s;        // read borrow
let r2 = &mut s;    // COMPILER ERROR — can't have mutable and read borrow at the same time
```

In one sentence: **many readers OR one writer — never both.**

This rule eliminates an entire class of bugs. You cannot read data while something else is modifying it. In a payment program, this matters a lot.

---

### When Values Go Out of Scope

When a variable goes out of scope (the `}` that closes the block it was declared in), Rust automatically drops it and frees the memory.

```rust
{
    let s = String::from("hello");    // s is created
    println!("{}", s);
}                                     // s goes out of scope here — memory freed automatically
```

No manual memory management. No `free()`. No garbage collector needed. The compiler inserts the cleanup code at the exact right moment.

---

## In Anchor

When you define an instruction in Anchor:

```rust
pub fn process_payment(ctx: Context<ProcessPayment>, amount: u64) -> Result<()> {
    let account = &mut ctx.accounts.user_account;   // mutable borrow
    account.balance -= amount;
    Ok(())
}
```

- `ctx.accounts.user_account` is borrowed mutably — one writer, no readers
- `amount` is a `u64` — it copies automatically (no `&` needed)
- When the function returns, all borrows end — Anchor can safely write the account state to the chain

The ownership system is not an obstacle. It is the mechanism that makes the program safe.
