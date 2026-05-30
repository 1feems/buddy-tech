# Lesson 1: Rust Data Types and Variables

> **Course:** Learning Rust for Solana
> **Concept:** Every value in Rust has a type — and choosing the right type is the first decision you make when writing a Solana program
> **Builds on:** Getting Rust installed (Lesson 0)

---

## What This Is

A **data type** tells Rust what kind of value a variable holds — a whole number, a decimal, true/false, a single character, or a piece of text.

In most programming languages this is a minor detail. In Rust it matters from the first line you write — because Rust uses types to catch mistakes before your program runs. If you try to put the wrong kind of value somewhere, Rust stops the program before it ever starts. This is especially important in Solana, where a mistake in a live program can mean real money is lost.

---

## Why Practitioners Use It

Every value in a Solana program is stored as a specific type. When a user sends SOL to your program, that payment amount is stored as a `u64`. When you track whether an account has been verified, that status is stored as a `bool`. When you store a wallet address, it is stored as `[u8; 32]`.

You do not get to skip types or let Rust figure it out later. Every piece of state your program holds needs a type from the start.

**What goes wrong without the right type:**
- Using a signed integer for a payment balance means the compiler will accept a negative balance — which makes no sense for real money
- Using a float for lamports means rounding errors can cause your program to lose tiny fractions of SOL over thousands of transactions
- Forgetting `mut` on an account means Rust will not let you update it when a payment arrives — your program will fail to compile

---

## Mental Model

> **Think of it like:** Labelled boxes in a warehouse.

Each box has a label that says exactly what kind of item goes inside — `u64` for payment amounts, `bool` for status flags, `[u8; 32]` for addresses. Rust checks every box before shipment. If you try to put a decimal number in a box labelled "whole numbers only," Rust stops you at the loading dock — not after the truck has left.

The labels are strict because when your program runs on Solana, it is running on thousands of machines at once with real money moving through it. You want Rust checking the boxes, not you.

---

## The Concept

### Key Terms

| Term | What it means | When you use it |
|---|---|---|
| `let` | Creates a new variable | Every time you store a value |
| `mut` | Allows a variable to change after it is set | When your program needs to update state |
| `u64` | Unsigned 64-bit integer — whole number, no negatives | Payment amounts, token balances, timestamps |
| `u8` | Unsigned 8-bit integer — whole number 0 to 255 | Bytes, wallet address components |
| `bool` | True or false — nothing else | Status flags: `is_paid`, `is_verified` |
| `[u8; 32]` | An array of 32 unsigned bytes | Wallet addresses on Solana |
| `&str` | A piece of text | Labels, names, error messages |
| `f64` | A decimal number | Rarely used in Solana — integer math is preferred |
| `as` | Converts one type to another | When you need to use two different types together |

---

### Signed vs Unsigned Integers — Pick by the Job

Rust gives you two families of whole numbers:

| | Signed (`i8`, `i32`, `i64`) | Unsigned (`u8`, `u32`, `u64`) |
|---|---|---|
| Can be negative? | Yes | No |
| Maximum value (64-bit) | 9.2 quadrillion | 18.4 quadrillion |
| Use for | Temperatures, gains/losses | Balances, counts, addresses |

**The rule for Solana:** If a value can never be negative — a balance, a timestamp, a count — use unsigned. You get twice the positive range and you prevent negative values from ever appearing.

---

### Variables Are Locked by Default

Rust locks every variable the moment you create it. This is not an accident — it is a deliberate design choice.

```rust
let balance = 1000;   // locked — cannot change
let mut balance = 1000; // unlocked — can change
```

If you never write `mut`, Rust assumes that value should stay exactly as you set it. Any code that tries to change it is a compiler error. In Solana programs, this means your account state cannot be modified unless you explicitly mark it mutable — which is exactly what you want when real money is involved.

---

### Why Floats Are Avoided in Solana

Solana stores all payment amounts in **lamports** — the smallest unit of SOL. There are 1,000,000,000 lamports in 1 SOL.

```rust
// ❌ Never do this for Solana payments
let amount: f64 = 0.001;   // floating point — rounding errors accumulate

// ✅ Always do this
let amount: u64 = 1_000_000; // one million lamports = 0.001 SOL — exact, no rounding
```

Floating point math rounds tiny fractions. Over thousands of transactions, those fractions add up to real money. Solana uses integer lamports precisely because integers have no rounding errors.

---

## The Syntax

```rust
// Creating a variable — locked by default
let balance: u64 = 1_000_000;

// Creating a variable that can change
let mut is_paid: bool = false;

// Updating a mutable variable
is_paid = true;

// Converting between types with `as`
let amount: f64 = 255.0;
let amount_as_byte: u8 = amount as u8;  // converts f64 → u8

// A wallet address — array of 32 bytes
let wallet_address: [u8; 32] = [0u8; 32];  // 32 zeros to start
```

**What each part means:**

| Part | What it does | Required or optional |
|---|---|---|
| `let` | Declares the variable | Required |
| `mut` | Allows the value to change later | Optional — add only when needed |
| `: u64` | Type annotation — tells Rust the type explicitly | Optional — Rust can often infer it |
| `= value` | Sets the starting value | Required |
| `;` | Ends the statement | Required |

---

## Practical Use Cases

| Use Case | What it looks like | Why types matter here |
|---|---|---|
| Token program — track a balance | `let mut balance: u64 = 0;` | `u64` prevents negative balances; `mut` allows updates when tokens are transferred |
| NFT program — track ownership | `let owner: [u8; 32] = wallet_address;` | A wallet address is exactly 32 bytes — `[u8; 32]` matches the Solana format exactly |
| Voting contract — track a vote | `let mut has_voted: bool = false;` | `bool` is the only type that makes sense for a yes/no flag |
| Staking program — track lock time | `let locked_until: u64 = current_timestamp + duration;` | Timestamps in Solana are `u64` — always positive, always whole numbers |
| DeFi protocol — calculate a fee | `let fee: u64 = amount / 100;` | Integer division keeps the result in lamports with no rounding |

---

## Real Example

Here is what a Solana payment account looks like using the types from this lesson — this is the kind of code you will write in Anchor:

```rust
// A Solana account that tracks a payment
// This is an Anchor account struct — a data structure stored on-chain
struct PaymentAccount {
    amount:   u64,       // payment in lamports — u64 because money can't be negative
    is_paid:  bool,      // has the payment been confirmed? — bool for yes/no status
    payer:    [u8; 32],  // the wallet address — Solana addresses are always [u8; 32]
}

// When a payment arrives, your program updates the account
// The account must be `mut` to accept changes
let mut account = PaymentAccount {
    amount:  0,
    is_paid: false,
    payer:   [0u8; 32],
};

// Payment received — update the account state
account.amount  = 1_000_000;  // 0.001 SOL in lamports
account.is_paid = true;        // flip the status flag
```

> **Note:** A production Anchor program has more structure around this — error handling, account validation, security checks. This shows the core pattern of how types are used in real on-chain state.

---

## Common Practitioner Mistakes

| Mistake | What goes wrong | How to avoid it |
|---|---|---|
| Using `f64` for a payment amount | Rounding errors accumulate across transactions — you lose fractions of SOL | Always use `u64` with lamports for any payment math |
| Using a signed integer (`i64`) for a balance | The compiler allows negative balances — which should be impossible | Use `u64` for balances — the unsigned type makes negative values impossible |
| Forgetting `mut` on an account that needs to update | Rust compile error when you try to modify the account | Add `mut` when you declare any variable that will change |
| Using `i32` when `u64` is needed | Overflow — `i32` maxes out at ~2 billion, `u64` handles trillions of lamports | Match the type to the Solana specification — balances and timestamps are `u64` |
| Mixing types without converting | Rust compile error — type mismatch | Use `as` to convert before doing math across types |

---

## When NOT to Use This

- **Don't use `f64` for anything involving SOL or tokens.** Use lamports (`u64`) instead. The only place floats appear in Solana is in display formatting for human-readable output — never in calculations.
- **Don't use `i64` for values that can't go negative.** If your value is a balance, timestamp, or count, use unsigned. Save signed integers for values that genuinely have a negative range.
- **Don't annotate the type when Rust can infer it.** Writing `let x: u64 = 5u64;` is redundant. Write `let x: u64 = 5;` — or just `let x = 5u64;`. Over-annotation makes code harder to read.

---

## Connection Forward

- **Next lesson:** Lesson 2 — Functions and Control Flow. Now that you can store values in typed variables, you will learn how to pass those values between parts of your program and make decisions based on them.
- **In Solana:** The types from this lesson appear in every account struct you will ever write. When you reach Lesson 5 (Structs), you will combine these types into the full account structures that live on-chain.

---

## 3 Things to Remember

1. Every Solana payment amount is `u64` — lamports, not floats, no exceptions
2. Variables are locked by default — add `mut` only when the value genuinely needs to change
3. Rust catches type mistakes before your program runs — a compile error now is better than a bug in a live program with real money
