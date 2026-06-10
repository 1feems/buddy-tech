# Exercise — Lesson 5: Ownership and Borrowing

> **What you are practicing:** Moving values, borrowing values, and understanding the difference
> **Estimated time:** 25 minutes
> **Where to code:** Rust Playground — play.rust-lang.org

---

## What You Are Building

A small program that manages a wallet label — a string that stores a wallet's nickname. You will move it, try to use it after the move (and see what Rust says), borrow it to read it, and borrow it mutably to change it.

---

## Before You Start

- [ ] Read the Lesson 5 lesson page
- [ ] Read the Lesson 5 study guide
- [ ] Open the Rust Playground: **play.rust-lang.org**

---

## Part 1 — Create and Move a Value

Paste this into the Playground and hit **Run**:

```rust
fn main() {
    let label = String::from("my-wallet");
    let new_label = label;

    println!("{}", new_label);
}
```

You should see:
```text
my-wallet
```

Now add one line after the `println!` to try printing `label`:

```rust
println!("{}", label);
```

**Run it.** You will get a compiler error. Read the error carefully — Rust tells you exactly what happened and on which line.

**What to notice:**
- The error says `label` was "moved"
- It tells you where ownership transferred to (`new_label`)
- This is not a crash — the program never ran. Rust stopped it before it started.

Fix it by removing that second `println!` before moving on.

---

## Part 2 — Clone When You Need Both

Replace your code with:

```rust
fn main() {
    let label = String::from("my-wallet");
    let new_label = label.clone();

    println!("Original: {}", label);
    println!("Clone: {}", new_label);
}
```

Run it. Both print. Both are valid. You asked for a full copy.

**When would you actually do this in a real program?** When you need to pass a string somewhere but also keep the original around. In Solana programs, you mostly work with references instead — cloning is expensive and avoided when possible.

---

## Part 3 — Borrow to Read

Instead of cloning, borrow. Replace your code with:

```rust
fn show_label(s: &String) {
    println!("Wallet label: {}", s);
}

fn main() {
    let label = String::from("my-wallet");
    show_label(&label);
    println!("Still have it: {}", label);
}
```

Run it. `label` is still valid after `show_label` runs — because `show_label` only borrowed it, not took it.

**What to notice:**
- The `&` in `&String` (function parameter) means "I accept a reference, not ownership"
- The `&` in `&label` (the call) means "I am passing a reference, not moving my value"
- Both sides have to match

---

## Part 4 — Borrow Mutably to Change It

Now modify the label. Replace your code with:

```rust
fn add_suffix(s: &mut String) {
    s.push_str("-v2");
}

fn main() {
    let mut label = String::from("my-wallet");
    add_suffix(&mut label);
    println!("{}", label);
}
```

Run it. You should see:
```text
my-wallet-v2
```

**Two things required for a mutable borrow:**
1. The variable must be declared `mut` (`let mut label`)
2. The reference must be `&mut` (in the function signature AND the call)

Try removing `mut` from the variable declaration and run again. Read the error.

---

## Part 5 — Break the Borrowing Rules (On Purpose)

Try this code:

```rust
fn main() {
    let mut label = String::from("my-wallet");

    let r1 = &label;
    let r2 = &mut label;

    println!("{} {}", r1, r2);
}
```

Run it. You will get an error.

**What Rust is telling you:** You cannot have a read borrow (`r1`) and a mutable borrow (`r2`) active at the same time. One or the other. Never both.

This is the core rule. Fix it by removing either `r1` or `r2` and making the code work with just one reference type.

---

## Your Agent

An agent that processes payments needs to update a subscriber's balance. Think through the ownership:

- When the instruction reads the current balance to check if the subscriber has enough funds — is that a borrow or a mutable borrow?
- When the instruction deducts the payment and writes the new balance — is that a borrow or a mutable borrow?
- Could both happen at the same time? What would Rust say if you tried?

You do not need to write Anchor code to answer this. Just think through the rules from this lesson applied to that scenario. Write your answers in a comment at the top of the Playground file.
