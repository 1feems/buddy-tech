# Session 8 — Traits and Abstractions — Synthesis

**Course:** Rust School
**Session:** 8
**Recording:** Check Telegram group for session resources
**Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-8-traits-and-abstractions.txt`
**Added:** 2026-06-03

---

## 1. Overview

- Traits are contracts — they define what functions a type must have, without saying how
- You implement a trait on a struct using `impl TraitName for StructName`
- Static dispatch (`impl Trait`) resolves the type at compile time — fast, function pointer on the stack
- Dynamic dispatch (`Box<dyn Trait>`) resolves the type at runtime — flexible, function pointer in the heap via a V-table
- `Box` is a smart pointer that stores a value in the heap — required for dynamic dispatch because heap size is flexible
- You can store multiple different types in one vector using `Vec<Box<dyn Trait>>`

**Homework assigned:** Practice traits by building an Animal program (Cat, Dog, speak function, mixed-type vector) — see homework page.

---

## 2. Why This Matters

Traits are one of Rust's core tools for writing reusable code. Without them, if you had ten different types that needed to share a function, you'd have to write ten separate versions of that function. With traits, you write one function that works for any type that follows the contract. This is exactly how Solana's Anchor framework defines shared behavior across different account types and instructions — traits are everywhere in real Rust code.

---

## 3. What You Need Before Starting

- Structs — you need to know how to define a struct with fields and a `new` function (Session 5)
- Functions — you need to know how to define a function and call it (Session 2)
- Stack and heap — introduced in this session for the first time

---

## 4. Key Terms

| Term | Meaning |
|---|---|
| Trait | A contract — lists what functions a type must have, without saying how they work |
| `impl TraitName for StructName` | How you make a struct follow a trait's contract |
| Static dispatch | Type is resolved at compile time using `impl Trait` — faster |
| Dynamic dispatch | Type is resolved at runtime using `Box<dyn Trait>` — more flexible |
| Box | A smart pointer that stores a value in the heap instead of the stack |
| Stack | Fast memory — size must be known at compile time |
| Heap | Flexible memory — size can change or be unknown until the program runs |
| V-table | A lookup table in the heap that stores function pointers for dynamic dispatch |

---

## 5. Summary

The session opened with the question: what do you do when two different types need to do the same thing? The instructor used animals as the example — a Cat and a Dog both need to speak, but they speak differently. Without traits, you'd have to write a separate function for Cat and a separate function for Dog. Traits let you write one function that works for both.

The instructor defined a trait called `Animal` with two functions: `name` and `speak`. A trait is just a list of function signatures — it doesn't say how the functions work, only that they must exist. Then the instructor created `Cat` and `Dog` structs and used `impl Animal for Cat` and `impl Animal for Dog` to fulfill the contract — each struct providing its own version of `name` and `speak`.

The class then explored two ways to use traits in functions. The first is `impl Trait` — static dispatch — where Rust knows the exact type at compile time. This is fast because the function pointer lives on the stack. The second is `Box<dyn Trait>` — dynamic dispatch — where Rust figures out the type when the program is actually running. This requires Box because the type's size isn't known at compile time, so the value needs to live in the heap. A V-table in the heap stores the function pointers for dynamic dispatch. The instructor showed that dynamic dispatch is slightly slower but makes the binary smaller and is the only option when you don't know the type up front.

The session closed with a practical use case: storing Cat and Dog in the same vector. In Rust, a vector can only hold one type. The solution is `Vec<Box<dyn Animal>>` — now the vector holds boxed trait objects, and you can loop over them calling `speak` on each one. The instructor encouraged practice and mentioned exploring the Ironclaw repository to see how traits are used in a real Rust project.

---

## 6. Worked Examples, Step by Step

### Example: Defining and implementing a trait

**What the instructor typed:**

```rust
pub trait Animal {
    fn name(&self) -> &str;
    fn speak(&self);
}

struct Cat {
    name: String,
}

impl Animal for Cat {
    fn name(&self) -> &str {
        &self.name
    }
    fn speak(&self) {
        println!("Meow!");
    }
}

struct Dog {
    name: String,
}

impl Animal for Dog {
    fn name(&self) -> &str {
        &self.name
    }
    fn speak(&self) {
        println!("Woof!");
    }
}
```

**What each part does:**

- `pub trait Animal` — defines a new trait called Animal. `pub` makes it accessible outside this file.
- `fn name(&self) -> &str;` — a function signature with no body. Any type that implements Animal must have this function.
- `fn speak(&self);` — same — any Animal must have a speak function.
- `impl Animal for Cat` — Cat is signing the contract. Everything inside must match the trait's signatures.
- `fn name(&self) -> &str { &self.name }` — Cat's version of name — returns a reference to its name field.
- `fn speak(&self) { println!("Meow!"); }` — Cat's version of speak — prints Meow!

**What happened when it ran:** No output yet — this is just setup. The trait and the implementations compile without error.

**Why the instructor showed this:** To demonstrate that the same function signature (`speak`) can do different things depending on which struct implements it.

---

### Example: Static dispatch with `impl Trait`

**What the instructor typed:**

```rust
fn speak(animal: &impl Animal) {
    println!("{}", animal.name());
    animal.speak();
}

let cat = Cat { name: String::from("Amy") };
speak(&cat);
```

**What each part does:**

- `fn speak(animal: &impl Animal)` — this function accepts any type that implements Animal. The `&` is a reference — we're borrowing the value, not taking ownership.
- `animal.name()` — calls whichever struct's `name` function. If Cat is passed, it runs Cat's version.
- `animal.speak()` — same — runs the speak function for whichever type was passed.

**What happened when it ran:**
```
Amy
Meow!
```

**Why the instructor showed this:** To show that one function can work for Cat, Dog, or any future type that implements Animal — without writing separate functions for each.

---

### Example: Dynamic dispatch with `Box<dyn Trait>`

**What the instructor typed:**

```rust
fn jump(animal: &Box<dyn Animal>) {
    animal.speak();
}

let animals: Vec<Box<dyn Animal>> = vec![
    Box::new(Cat { name: String::from("Amy") }),
    Box::new(Dog { name: String::from("Rex") }),
];

for animal in &animals {
    animal.speak();
}
```

**What each part does:**

- `Box::new(Cat { ... })` — creates a Cat and stores it in the heap. The Box is the pointer to it.
- `Vec<Box<dyn Animal>>` — a vector that holds boxed trait objects. Multiple types are allowed.
- `for animal in &animals` — loops through each item in the vector.
- `animal.speak()` — calls the speak function. Rust looks up the right function in the V-table at runtime.

**What happened when it ran:**
```
Meow!
Woof!
```

**Why the instructor showed this:** To demonstrate the one real-world use case that requires dynamic dispatch — storing and working with multiple different types together.

---

## 7. Key Concepts Covered

### Traits as contracts

A trait is a list of function signatures. It says "any type that wants to be called an Animal must have these functions" — but it doesn't say how the functions work. Each struct that implements the trait decides that on its own. Think of it like a job posting: the posting says what skills you need, but it doesn't tell you how to do the work.

```rust
pub trait Animal {
    fn name(&self) -> &str;
    fn speak(&self);
}
```

### Static dispatch vs dynamic dispatch

Static dispatch (`impl Trait`) is when Rust locks in the type at compile time. It's like knowing exactly who you're calling before you pick up the phone — fast, no looking up required. The function pointer lives on the stack.

Dynamic dispatch (`Box<dyn Trait>`) is when Rust figures out the type when the program runs. It's like looking up a number in a directory before calling — one extra step. The function pointer lives in the heap in a V-table. Slightly slower, but necessary when you don't know the type at compile time or when you need to store multiple types together.

### Stack vs heap

Stack memory is fast. The size of everything on the stack must be known before the program runs. Heap memory is flexible — values can be any size and can change. Box explicitly puts a value in the heap, which is why it's needed for dynamic dispatch: when the type isn't known at compile time, Rust needs the flexible size that heap storage provides.

---

## 8. Common Confusions

- **"Why can't I just write `dyn Animal` without Box?"** — `dyn Animal` means the type is unknown until runtime, so Rust doesn't know its size. Box solves this by putting the value in the heap where size is flexible. Without Box, Rust refuses to compile.
- **"What's the point of `Box` if the Cat still takes up memory either way?"** — The difference is where. Without Box, Cat lives on the stack and its size must be known at compile time. With Box, Cat lives in the heap and can be referenced by a pointer of fixed size — that pointer is what the stack holds.
- **"impl Trait vs Box<dyn Trait> — which should I use?"** — Default to `impl Trait`. It's simpler and faster. Use `Box<dyn Trait>` only when you need to store multiple types in one place or when the type isn't known until runtime.

---

## 9. Q&A

**Q: From the recording — Can you explain Box again?**
A: Box is a way to store a value in the heap instead of the stack. Normally when you create a variable, it lives on the stack. Stack memory is fast but requires the size to be fixed at compile time. Box says "put this value in the heap" — which lets the size be flexible. The Box itself (the pointer) lives on the stack, but the actual data lives in the heap. This is required for dynamic dispatch because `dyn Trait` types don't have a known size at compile time.

**Q: From the recording — What is the actual benefit of Box? Why should we use it?**
A: Boxes are used when you don't know the size or type of a value at compile time — like when data comes from an API at runtime. Stack requires known sizes. Heap is flexible. Box gives you that flexibility. The other main use is dynamic dispatch: `Box<dyn Trait>` lets you store different types that share a trait in the same collection.

---

## 10. Try This Before Moving On

1. Define a trait called `Vehicle` with one function: `move_forward(&self)`. Implement it on two structs: `Car` and `Bike`. Call `move_forward` on both.
2. Write a function that takes `&impl Vehicle` and calls `move_forward`. Pass a Car and a Bike to it.
3. Create a `Vec<Box<dyn Vehicle>>` with a Car and a Bike in it. Loop over it and call `move_forward` on each.

---

## 11. Connections

- **Exercise:** `lessons/rust-school/session-8/06-exercise.md`
- **Homework:** `rust-journey/rust-school/homework/session-8/homework.md`
- **Next lesson:** Session 9 — topics TBD. Traits are foundational — you will use them in almost every concept that follows.

---

## 12. On-Chain Agent Payment Connection

Traits are used throughout Solana's Anchor framework. When you define an account struct in Anchor, it implements traits that tell the framework how to serialize and deserialize the account data. When you write instruction handlers, they follow trait-like patterns that define what inputs they accept. Understanding how traits let different types share behavior is essential for reading and writing Anchor programs — every Solana program you write will use this pattern.

---

## 13. Source

- **Recording:** Check Telegram group for session resources
- **Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-8-traits-and-abstractions.txt`
- **Course:** Rust School
- **Session:** 8
