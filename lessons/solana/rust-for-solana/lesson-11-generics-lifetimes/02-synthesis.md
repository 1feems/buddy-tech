---
title: "Lesson 11 Synthesis — Generics and Lifetimes"
description: "How generics and lifetimes work in Rust, and what the 'info syntax means in every Anchor context struct."
---

# Lesson 11 Synthesis — Generics and Lifetimes

---

## Generics — write once, use for any type

A generic function works with any type that meets certain requirements:

```rust
fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];
    for item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}
```

`T` is a placeholder for the actual type. When you call `largest(&[1, 5, 3])`, Rust fills in `T = i32`. When you call `largest(&["a", "z", "b"])`, Rust fills in `T = &str`. Same code, both work.

In Solana, `Account<'info, T>` is a generic type. The `T` is your account struct — `Account<'info, SubscriptionAccount>`, `Account<'info, SubscriptionPlan>`.

---

## Lifetimes — how long is this reference valid?

A lifetime annotation says "this reference is valid for at least as long as this scope."

In Anchor, every context struct has a `'info` lifetime:

```rust
#[derive(Accounts)]
pub struct Subscribe<'info> {
    pub subscriber: Signer<'info>,
    #[account(mut)]
    pub subscription: Account<'info, SubscriptionAccount>,
    pub system_program: Program<'info, System>,
}
```

The `'info` on each field means: "the references inside this struct are all valid for the same duration — the duration of this instruction call."

**You do not need to manage `'info` manually.** Anchor generates it. You need to recognize the syntax and reproduce it when writing new instructions.

---

## The pattern you will always use

```rust
pub struct YourInstruction<'info> {
    // Signer types always need 'info
    pub user: Signer<'info>,
    
    // Account types always need 'info + the account struct type
    #[account(mut)]
    pub some_account: Account<'info, SomeAccountStruct>,
    
    // Program types always need 'info
    pub system_program: Program<'info, System>,
}
```

Copy this pattern. Replace `YourInstruction` and the account types. The `'info` lifetime is always the same name by convention.

---

## Key terms

| Term | What it means |
|---|---|
| **Generic** (`<T>`) | A placeholder type — filled in when the code is actually used |
| **Lifetime** (`'a`) | A label for how long a reference stays valid |
| **`'info`** | The standard lifetime name in Anchor context structs |
| **Monomorphization** | Rust compiles a separate version of generic code for each type used — no runtime cost |

---

## Where to study this

Full content is in **Ackee School Lesson 2 — Rust 101**:

→ `lessons/solana/ackee-school/lesson-2-rust-101/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-2-rust-101/03-lesson.md`
