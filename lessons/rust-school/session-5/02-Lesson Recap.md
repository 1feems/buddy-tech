# Session 5 — Structs, impl Blocks & State Design — Synthesis

**Course:** Rust School
**Session:** 5
**Recording:** [Google Drive](https://drive.google.com/file/d/1bFHNJng7zua8O0iFktyGBZ3cyiksqFKG/view?usp=sharing)
**Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-5-structs-and-state-design.txt`
**Added:** 2026-05-29

---

## 1. Overview

What was covered in plain language.

- A struct is a blueprint — it defines what fields a piece of data has and what type each field is. Creating an instance fills in the blanks
- Access fields with dot notation. To change any field, the entire instance must be declared `mut` — you cannot make individual fields mutable
- Field init shorthand lets you skip `field: field` repetition when a parameter name matches the field name. Struct update syntax (`..other`) copies remaining fields from an existing instance
- `impl` blocks attach methods to a struct. `&self` = read-only, `&mut self` = modify, `self` = take ownership
- Associated functions (no `self`) are called with `::` and are typically used as constructors — like `Wallet::new()`
- `#[derive(Debug)]` and `{:?}` let you print a whole struct for debugging
- Every Solana account is a Rust struct — this session is the direct bridge from Rust to Solana

**Homework assigned:** Create a struct with at least three fields. Add `impl` with `&self` and `&mut self` methods. Add an associated function constructor. Extend the wallet example with a `withdraw` method.

---

## 2. Why This Matters

Primitive types like `u64` and `String` describe individual values. Real programs deal with things that have multiple properties at once — a user with a name, email, and sign-in count; a wallet with a balance and owner. Structs let you model these things cleanly. In Solana, every on-chain account is a Rust struct. Understanding structs is the direct prerequisite for writing Anchor programs.

---

## 3. What You Need Before Starting

- Session 2: variables, types, and functions
- Session 3: ownership and borrowing — especially why `String` fields in a struct are owned, and what happens when you use struct update syntax with `String` fields
- Session 4: `Result` — used in real struct methods that can fail

---

## 4. Key Terms

| Term | Meaning |
|---|---|
| Struct | A custom type that groups related named fields. Defines the shape of a piece of data |
| Instance | A specific value created from a struct. The actual data, not the blueprint |
| Field | A named value inside a struct, with a declared type |
| Dot notation | How you access or update a struct field: `user.email` |
| `impl` block | Where you define methods and associated functions that belong to a struct |
| Method | A function in an `impl` block that takes `self` in some form. Called with `.` on an instance |
| `&self` | Read-only access to the instance. Does not take ownership |
| `&mut self` | Mutable access — lets the method change fields. Instance variable must be `mut` |
| `self` | Takes ownership of the instance inside the method. The original is gone after the call |
| Associated function | A function in `impl` that has no `self` parameter. Called with `::`. Typically a constructor |
| `#[derive(Debug)]` | An attribute that enables debug printing of a struct |
| `{:?}` | The format specifier for debug printing a struct |
| Field init shorthand | Skipping `name: name` when a variable has the same name as the field |
| Struct update syntax | `..other` — copies remaining fields from an existing instance into a new one |

---

## 5. Summary

The session opened with the instructor asking: how does a real program model something — a user, a wallet, a transaction? Primitive types like `u64` and `String` describe individual values, but real things have multiple properties at once. Structs solve this. A struct is a blueprint that groups related fields under one name. You define the field names and their types once, then create instances that fill in the actual data. The instructor's framing: "A struct is a blueprint. An instance is the actual data." The `#[derive(Debug)]` attribute and `{:?}` format specifier let you print an entire struct at once — useful for debugging without having to write out every field manually.

The session then covered two syntax conveniences. Field init shorthand lets you skip writing `username: username` when a variable name already matches the field name — you just write `username`. Struct update syntax (`..other`) lets you create a new instance by specifying only the fields you want to change and copying the rest from an existing instance. An important ownership gotcha: update syntax moves heap-allocated fields like `String`. After `let user2 = User { email: ..., ..user1 }`, `user1.username` is gone because it was moved into `user2`. Fields with `Copy` types like `u64` and `bool` are unaffected — those are stack-copied.

The second half of the session was `impl` blocks — how you attach behavior to a struct. Methods that take `&self` can read the data but not change it. Methods that take `&mut self` can modify it, but the variable must be declared `mut`. Methods that take `self` (no reference) consume the struct — ownership transfers and the original is gone after the call. The instructor built a `Wallet` struct live in class, adding a `deposit` method that incremented the balance. Associated functions — those with no `self` parameter — are called with `::` rather than `.` and typically serve as constructors. `Wallet::new()` is the idiomatic pattern.

The session closed by connecting structs directly to Solana. Every Solana account is a Rust struct. The fields you define are the bytes stored on-chain. The `impl` block holds the logic. The `&mut self` methods mirror the writable account pattern in Anchor instructions.

---

## 6. Worked Examples, Step by Step

### Example: Defining and using a struct

**What the instructor typed:**

```rust
#[derive(Debug)]
struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}

let mut user1 = User {
    active: true,
    username: String::from("alice"),
    email: String::from("alice@example.com"),
    sign_in_count: 1,
};

user1.email = String::from("newalice@example.com");
println!("{:?}", user1);
```

**What each part does:**

- `#[derive(Debug)]` — enables the `{:?}` debug print format
- `struct User { ... }` — defines the blueprint with four named fields
- `let mut user1 = User { ... }` — creates an instance with all fields filled in. `mut` required to change any field
- `user1.email = ...` — updates the email field using dot notation
- `println!("{:?}", user1)` — prints the entire struct at once

**Why the instructor showed this:** To show the complete lifecycle — define the struct, create an instance, update a field, print it.

---

### Example: The Wallet — `impl` block with `&mut self`

**What the instructor typed:**

```rust
struct Wallet {
    balance: u64,
}

impl Wallet {
    fn deposit(&mut self, amount: u64) {
        self.balance += amount;
    }
}

fn main() {
    let mut wallet = Wallet { balance: 400 };
    wallet.deposit(1000);
    println!("Balance: {}", wallet.balance);  // 1400
}
```

**What each part does:**

- `impl Wallet` — opens an implementation block for the `Wallet` type
- `fn deposit(&mut self, amount: u64)` — a method that modifies the instance. `&mut self` = read and write. `amount` = the deposit amount
- `self.balance += amount` — accesses and modifies the field through `self`
- `let mut wallet = Wallet { balance: 400 }` — `mut` is required because `deposit` needs `&mut self`
- `wallet.deposit(1000)` — method call using dot notation

**Why the instructor showed this:** The `Wallet` example ties together structs, methods, and mutability in a real-world context directly relevant to Solana.

---

### Example: Associated function as constructor

**What the instructor typed:**

```rust
impl Rectangle {
    fn square(size: u32) -> Rectangle {
        Rectangle { width: size, height: size }
    }
}

let sq = Rectangle::square(5);
```

**What each part does:**

- No `self` parameter — this is an associated function, not a method
- `Rectangle::square(5)` — called with `::`, not `.`
- Returns a new `Rectangle` with equal width and height

**Why the instructor showed this:** Associated functions are the idiomatic way to write constructors in Rust. `Wallet::new()` follows this same pattern.

---

## 7. Key Concepts Covered

### Struct definition vs instance

The struct definition is the blueprint — it exists only in code. An instance is the actual data. You can create as many instances as you want from the same struct definition.

### `mut` applies to the whole instance

You cannot make individual fields mutable. Either the whole instance is `mut` or none of it is. If you need to change any field, declare the variable `mut`.

### `&self` vs `&mut self` vs `self`

- `&self` — read-only. Does not take ownership. Many can exist at once.
- `&mut self` — read and write. Variable must be `mut`. Only one mutable reference at a time.
- `self` — takes ownership. The original instance is gone after the method call. Rare.

### Struct update syntax moves heap fields

`let user2 = User { email: new_email, ..user1 }` copies all remaining fields from `user1`. But `String` fields are moved — `user1.username` is gone after this. `Copy` types like `bool` and `u64` are unaffected.

### Use `String` not `&str` for struct fields

`String` means the struct owns its text data. `&str` requires lifetime annotations — an advanced topic. Use `String` to keep it simple.

---

## 8. Common Confusions

- **"Why do I get a 'cannot borrow as mutable' error?"** — The instance variable is not declared `mut`. Add `mut` to the `let` declaration.
- **"Why is `user1.username` invalid after struct update syntax?"** — `String` is a heap type. Update syntax moves it into `user2`. Fields that are `Copy` types (`bool`, `u64`) are not affected.
- **"When do I use `::` vs `.`?"** — Use `.` for methods (`wallet.deposit()`). Use `::` for associated functions (`Wallet::new()`).
- **"Can I print a struct with `{}`?"** — No. You need `#[derive(Debug)]` on the struct and `{:?}` in the format string.
- **"Can a struct have more than one `impl` block?"** — Yes. Multiple `impl` blocks for the same type are valid. All methods still belong to the same type.

---

## 9. Q&A

No student questions were recorded in this session's transcript.

---

## 10. Try This Before Moving On

1. Define a `BankAccount` struct with `owner: String`, `balance: u64`, and `is_active: bool`. Create an instance.
2. Add an `impl` block with a `deposit(&mut self, amount: u64)` method and a `withdraw(&mut self, amount: u64) -> Result<(), String>` method.
3. Add an associated function `new(owner: String) -> BankAccount` that creates an account with zero balance and `is_active: true`.

---

## 11. Connections

- **Homework:** Build a `Wallet` struct with at least three fields. Add `&self` method, `&mut self` method, and an associated constructor. Extend the class example with a `withdraw` method
- **Next:** Phase 2 — Solana programs. Every Anchor account is a Rust struct. Session 5 is the foundation for everything ahead

---

## 12. On-Chain Agent Payment Connection

In Anchor, a Solana account looks like this:

```rust
#[account]
pub struct PaymentAccount {
    pub owner: Pubkey,
    pub balance: u64,
    pub is_active: bool,
}
```

That is a Rust struct. The fields are stored on-chain as bytes. The `impl` block holds the logic. The `&mut self` methods mirror the writable account pattern in Solana instructions. Every concept from this session — struct definition, instance creation, `&mut self` methods, associated constructors — maps directly to how Anchor programs are structured.

---

## 13. Source

- **Recording:** [Google Drive](https://drive.google.com/file/d/1bFHNJng7zua8O0iFktyGBZ3cyiksqFKG/view?usp=sharing)
- **Transcript:** `pipeline/transcripts/rust-school/cleaned/lesson-5-structs-and-state-design.txt`
- **Course:** Rust School
- **Session:** 5
