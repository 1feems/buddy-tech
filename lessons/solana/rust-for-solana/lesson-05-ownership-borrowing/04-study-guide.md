# Study Guide — Lesson 5: Ownership and Borrowing

> Use this after reading the Lesson 5 lesson page and synthesis.
> Goal: lock in the rules, understand the why, practice the core patterns.

---

## 1. Lesson Recap

- Every value has exactly one owner. When the owner goes out of scope, the value is freed.
- When you assign a heap value (like `String`) to a new variable, ownership **moves** — the original is no longer valid.
- Simple types like integers and booleans are **copied** — both variables stay valid.
- A **reference** (`&T`) lets you use a value without taking ownership — read-only, many can exist at once.
- A **mutable reference** (`&mut T`) lets you modify a borrowed value — only one can exist at a time.
- You cannot have a mutable reference and a read reference at the same time.
- The compiler enforces all of this. Ownership errors are compile-time errors, not runtime crashes.

---

## 2. Terms To Know

| Term | What it means | Example |
|---|---|---|
| **Owner** | The variable responsible for a value | `let s = String::from("hello");` — `s` is the owner |
| **Move** | Ownership transfers to a new variable — original is gone | `let s2 = s1;` — `s1` can no longer be used |
| **Copy** | Value is duplicated — both variables valid | `let y = x;` when `x` is an integer |
| **Clone** | Explicit full copy of a heap value | `let s2 = s1.clone();` |
| **Borrow** `&T` | Read-only reference — does not take ownership | `fn read(s: &String)` |
| **Mutable borrow** `&mut T` | Write reference — one at a time only | `fn edit(s: &mut String)` |
| **Lifetime** | How long a reference stays valid — compiler tracks automatically | `&'a str` — seen in Anchor types |
| **Drop** | When a value goes out of scope and its memory is freed | Happens at the `}` that closes the scope |
| **Scope** | The block a variable lives in — between `{` and `}` | Determines when drop happens |

---

## 3. The Big Idea

Rust trades flexibility for safety. You cannot do things the easy way. You have to declare who owns what, and who can change what.

In exchange, Rust guarantees:
- No memory leaks — values are always cleaned up
- No use-after-free — you cannot use a value that has been moved or dropped
- No data races — you cannot read and write the same value at the same time

**Memory hook:** The ownership system is not just rules — it is Rust's way of knowing exactly when to free memory, without paying a garbage collector to figure it out at runtime.

---

## 4. The Rule In One Sentence

At any moment, a value can have **many readers OR one writer** — never both.

---

## 5. Common Confusions

**"Why can't I use `s1` after `let s2 = s1`?"**
Because `String` is heap-allocated. Rust moves it to `s2` — there is only one owner. If you need both, use `.clone()`.

**"When do I need `&` and when do I need `&mut`?"**
- `&` when the function only reads the value
- `&mut` when the function needs to change the value
- No `&` at all when the function should take ownership (and the caller does not need the value back)

**"What types copy automatically?"**
Integers (`u8`, `i32`, `u64`…), booleans (`bool`), floats (`f32`, `f64`), characters (`char`), and tuples or arrays of these types. `String` and `Vec` do not copy — they move.

**"Why does Rust care about this so much?"**
Because Rust programs run without a garbage collector. The ownership system is how the compiler knows exactly when to free memory — at compile time, not runtime.

---

## 6. Practice Questions

Answer these in your own words before checking:

1. You write `let s2 = s1;` where `s1` is a `String`. Then you try to print `s1`. What happens and why?
2. What is the difference between `&String` and `&mut String` as a function parameter?
3. Can you have two `&mut` references to the same value at the same time? Why or why not?
4. What does `.clone()` do that a simple assignment does not?
5. When does Rust free the memory for a variable?

---

## 7. Solana Connection

In Anchor, you never own the accounts your instruction receives — you borrow them.

```rust
let account = &ctx.accounts.user_account;        // read borrow
let account = &mut ctx.accounts.user_account;    // mutable borrow — needed to update state
```

`#[account(mut)]` in the accounts struct is you declaring to Anchor: "I need a mutable borrow on this account." Without it, Rust will not let you modify the account data.

The ownership rules that feel abstract in exercises are enforced in real Solana programs. A bug that ownership would catch — like two instructions modifying the same account at the same time — can drain a contract on mainnet.
