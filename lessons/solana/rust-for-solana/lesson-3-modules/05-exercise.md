# Exercise — Lesson 3: Basic Modules

> **Use Case: Building the module skeleton of a subscription payment contract**
> **What you are practicing:** Splitting a program into modules, public vs private functions, calling functions by module path
> **Estimated time:** 25–35 minutes
> **Where to code:** Terminal + VS Code (multiple files required)

---

## What You Are Building

A real Solana subscription payment program is split into three modules:

- `plans` — a merchant publishes a plan with a price and billing period
- `delegation` — checks whether a payment transfer is allowed for a subscriber
- `payment` — collects the payment for one billing cycle

You will build the skeleton of this program. Each module gets one public function (the instruction the outside world can call) and one private helper (internal logic that stays hidden). This is the exact structure the Solana Foundation subscription program uses.

---

## Before You Start

- [ ] Read the lesson page for Lesson 3
- [ ] Read the study guide for Lesson 3
- [ ] Have VS Code open
- [ ] Have Rust installed — run `rustc --version` to confirm

---

## Setup

In Terminal:
```text
cargo new subscription_contract --lib
cd subscription_contract
code .
```

You get `src/lib.rs`. This is a **library crate** — no `fn main`, no executable. Anchor programs are built this way. The program is called by the Solana runtime, not run directly.

---

## Steps

### Step 1: Declare the three modules in `lib.rs`

Replace everything in `src/lib.rs` with:

```rust
pub mod plans;
pub mod delegation;
pub mod payment;
```

Save. In Terminal, run:
```text
cargo build
```

You will see three errors like:
```text
error[E0583]: file not found for module `plans`
error[E0583]: file not found for module `delegation`
error[E0583]: file not found for module `payment`
```

**What this means:** You declared three modules with a semicolon — telling Rust each one lives in its own file. The files don't exist yet. This is exactly the error you get in Anchor when you declare `pub mod instructions;` but haven't created `instructions.rs`.

---

### Step 2: Create `plans.rs`

In VS Code, right-click the `src/` folder → New File → name it `plans.rs`.

Paste this and save:

```rust
pub fn create_plan(amount: u64, period_days: u64) -> bool {
    if !validate_amount(amount) {
        return false;
    }
    println!("Plan created: {} lamports every {} days", amount, period_days);
    true
}

fn validate_amount(amount: u64) -> bool {
    amount > 0
}
```

**What this means:**
- `pub fn create_plan` — the public instruction. External code (the Solana runtime, a client) can call this.
- `fn validate_amount` — private helper. Only code inside `plans.rs` can use it. The outside world never sees it.
- The merchant calls `create_plan` with a price and a billing period. The private helper checks the amount is valid before anything is stored.

---

### Step 3: Create `delegation.rs`

New File → `delegation.rs`:

```rust
pub fn is_payment_allowed(subscriber: &str, amount: u64) -> bool {
    if !check_active(subscriber) {
        return false;
    }
    println!("Delegation check passed for {} — {} lamports", subscriber, amount);
    true
}

fn check_active(subscriber: &str) -> bool {
    !subscriber.is_empty()
}
```

**What this means:**
- `pub fn is_payment_allowed` — before any payment is pulled, the program checks the delegation PDA. This is that check.
- `fn check_active` — private. Validates the subscriber account is active. The caller never needs to know how this works internally.

---

### Step 4: Create `payment.rs`

New File → `payment.rs`:

```rust
pub fn collect_payment(subscriber: &str, amount: u64) -> bool {
    if !verify_subscription(subscriber) {
        return false;
    }
    println!("Payment collected: {} lamports from {}", amount, subscriber);
    true
}

fn verify_subscription(subscriber: &str) -> bool {
    !subscriber.is_empty()
}
```

**What this means:**
- `pub fn collect_payment` — the merchant calls this each billing cycle to pull payment.
- `fn verify_subscription` — private check that the subscription is still active before transferring lamports.

Run `cargo build`. It should compile with no errors.

---

### Step 5: Call the modules from a test

Add this to the bottom of `lib.rs`:

```rust
pub mod plans;
pub mod delegation;
pub mod payment;

#[cfg(test)]
mod tests {
    use super::plans;
    use super::delegation;
    use super::payment;

    #[test]
    fn test_subscription_flow() {
        let plan_ok = plans::create_plan(1_000_000, 30);
        assert!(plan_ok, "Plan should be created");

        let allowed = delegation::is_payment_allowed("subscriber_wallet_abc", 1_000_000);
        assert!(allowed, "Payment should be allowed");

        let collected = payment::collect_payment("subscriber_wallet_abc", 1_000_000);
        assert!(collected, "Payment should be collected");
    }
}
```

Run:
```text
cargo test -- --nocapture
```

You should see:
```text
Plan created: 1000000 lamports every 30 days
Delegation check passed for subscriber_wallet_abc — 1000000 lamports
Payment collected: 1000000 lamports from subscriber_wallet_abc
test tests::test_subscription_flow ... ok
```

**What this means:** You just ran the three core steps of a subscription payment on-chain: publish a plan, check the delegation, collect payment. Each step lives in its own module. The test wires them together in order.

---

### Step 6: Try to call a private function

Inside `test_subscription_flow`, add:

```rust
plans::validate_amount(500_000);
```

Run `cargo build`. You will see:
```text
error[E0603]: function `validate_amount` is private
```

Remove the line and run `cargo build` again to confirm it compiles.

**Why this matters:** In a real payment contract, the security checks (`validate_amount`, `verify_subscription`) must stay private. If they were public, an attacker could call them directly and manipulate the results. Private by default is a security feature, not just an organisation tool.

---

### Step 7: Shorten paths with `use`

Update the test to import `collect_payment` directly:

```rust
#[cfg(test)]
mod tests {
    use super::plans;
    use super::delegation;
    use super::payment::collect_payment;

    #[test]
    fn test_subscription_flow() {
        let plan_ok = plans::create_plan(1_000_000, 30);
        assert!(plan_ok);

        let allowed = delegation::is_payment_allowed("subscriber_wallet_abc", 1_000_000);
        assert!(allowed);

        let collected = collect_payment("subscriber_wallet_abc", 1_000_000);
        assert!(collected);
    }
}
```

Run `cargo test -- --nocapture`. Same output, shorter call site.

**Note:** For functions, Rust convention is to import the module (`use super::payment;`) and keep `payment::collect_payment()` at the call site — this makes it clear the function is not defined locally. Importing the function directly is valid but hides where it comes from. In Anchor programs you will see both styles.

---

## What Your Project Looks Like

```
subscription_contract/
├── Cargo.toml
└── src/
    ├── lib.rs          ← declares pub mod plans; delegation; payment;
    ├── plans.rs        ← create_plan (pub), validate_amount (private)
    ├── delegation.rs   ← is_payment_allowed (pub), check_active (private)
    └── payment.rs      ← collect_payment (pub), verify_subscription (private)
```

This is the same structure as the Solana Foundation subscription program — three modules, each responsible for one part of the payment lifecycle, private helpers locked inside each module.

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| `pub mod plans;` but no `plans.rs` | Error: file not found for module | Create `src/plans.rs` — name must match exactly |
| Function without `pub` in module file | Error: function is private | Add `pub` before `fn` |
| Calling `validate_amount` from outside | Error: function is private | Private by design — only callable inside `plans.rs` |
| Missing `use super::plans;` in test | Error: cannot find `plans` in scope | Add `use super::plans;` at top of test module |

---

## Stretch Challenge

Add a fourth module: `cancel.rs`. It should have:
- `pub fn cancel_subscription(subscriber: &str) -> bool` — marks the subscription as cancelled
- A private helper that validates the subscriber address is not empty

Wire it into the test: after `collect_payment`, call `cancel_subscription`. Confirm the test still passes.
