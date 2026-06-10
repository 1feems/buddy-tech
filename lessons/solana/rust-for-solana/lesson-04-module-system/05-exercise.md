# Exercise — Lesson 4: Full Module System

> **Use Case: Wiring the full module system of a subscription payment contract**
> **What you are practicing:** File-backed child modules, absolute paths (`crate::`), `pub use` re-exporting, and reading a real Anchor `lib.rs`
> **Estimated time:** 30–40 minutes
> **Where to code:** Terminal + VS Code

---

## What You Are Building

In Lesson 3 you built the flat module skeleton — three files, one public function each. Real Anchor programs go further: modules have child modules, `lib.rs` re-exports key functions so clients don't need to know the internal structure, and every path is written to survive refactoring.

You will extend the Lesson 3 project so the `payment` module has a `security` child module — the same pattern the Solana subscription program uses to separate payment collection from its security checks. Then you will move that child module to its own file, matching how production Anchor programs are laid out.

---

## Before You Start

- [ ] Completed Lesson 3 exercise — you need `subscription_contract/` from that exercise
- [ ] Read the lesson page for Lesson 4
- [ ] Read the study guide for Lesson 4

Open the `subscription_contract/` project from Lesson 3 in VS Code. All steps continue from there.

---

## Steps

### Step 1: Confirm the Lesson 3 project still works

In Terminal, from inside `subscription_contract/`:
```text
cargo test -- --nocapture
```

All three tests should pass. If anything is broken, fix it before continuing.

---

### Step 2: Add a `security` child module inside `payment.rs`

Open `src/payment.rs`. Replace the entire file with:

```rust
pub fn collect_payment(subscriber: &str, amount: u64) -> bool {
    if !security::verify(subscriber, amount) {
        return false;
    }
    println!("Payment collected: {} lamports from {}", amount, subscriber);
    true
}

pub mod security {
    pub fn verify(subscriber: &str, amount: u64) -> bool {
        if subscriber.is_empty() {
            return false;
        }
        if amount == 0 {
            return false;
        }
        true
    }

    fn log_check(subscriber: &str) {
        let _ = subscriber;  // private — internal audit log only
    }
}
```

Save. Run:
```text
cargo test -- --nocapture
```

**What this means:**
- `pub mod security { ... }` — an inline child module inside `payment.rs`. It groups all security checks in one place.
- `security::verify(...)` — called from `collect_payment` using a relative path. No `crate::` needed because `security` is a sibling in the same file.
- `fn log_check` — private to the `security` module. Even `collect_payment` cannot call it. This models the real program: the audit log logic is completely internal.

---

### Step 3: Call the child module from the test

Update `lib.rs` to add a second test:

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
        assert!(plan_ok);

        let allowed = delegation::is_payment_allowed("subscriber_wallet_abc", 1_000_000);
        assert!(allowed);

        let collected = payment::collect_payment("subscriber_wallet_abc", 1_000_000);
        assert!(collected);
    }

    #[test]
    fn test_security_check_directly() {
        let valid = payment::security::verify("subscriber_wallet_abc", 1_000_000);
        assert!(valid, "Valid subscriber and amount should pass");

        let empty_subscriber = payment::security::verify("", 1_000_000);
        assert!(!empty_subscriber, "Empty subscriber should fail");

        let zero_amount = payment::security::verify("subscriber_wallet_abc", 0);
        assert!(!zero_amount, "Zero amount should fail");
    }
}
```

Run `cargo test -- --nocapture`. Both tests should pass.

**What this means:**
- `payment::security::verify(...)` — three segments: module (`payment`), child module (`security`), function (`verify`). This is the same shape as `instructions::transfer::handler(ctx, amount)` in Anchor.

---

### Step 4: Use an absolute path

In `payment.rs`, change the call to `security::verify` to use an absolute path:

```rust
pub fn collect_payment(subscriber: &str, amount: u64) -> bool {
    if !crate::payment::security::verify(subscriber, amount) {
        return false;
    }
    println!("Payment collected: {} lamports from {}", amount, subscriber);
    true
}
```

Run `cargo test`. Still passes.

**Why use `crate::`?** Absolute paths survive refactoring. If you move `collect_payment` to a different module, `crate::payment::security::verify` still points to the right place. A relative path would break. In Anchor `lib.rs`, instruction calls always use absolute paths: `instructions::transfer::handler(ctx, amount)` — starting from the crate root.

Change it back to the relative path (`security::verify(...)`) for clarity — both are valid.

---

### Step 5: Move `security` to its own file

The `security` child module is growing. Move it out of `payment.rs` into its own file.

**In `payment.rs`**, change the child module declaration to a semicolon (file-backed):

```rust
pub fn collect_payment(subscriber: &str, amount: u64) -> bool {
    if !security::verify(subscriber, amount) {
        return false;
    }
    println!("Payment collected: {} lamports from {}", amount, subscriber);
    true
}

pub mod security;
```

**Create the folder and file.** In VS Code, right-click `src/` → New Folder → name it `payment`. Then right-click the new `payment/` folder → New File → name it `security.rs`.

Paste this into `src/payment/security.rs`:

```rust
pub fn verify(subscriber: &str, amount: u64) -> bool {
    if subscriber.is_empty() {
        return false;
    }
    if amount == 0 {
        return false;
    }
    true
}

fn log_check(subscriber: &str) {
    let _ = subscriber;
}
```

Run `cargo test`. All tests pass. Nothing changed externally — the paths are identical. Only the file location moved.

**Your folder structure now:**

```
src/
├── lib.rs              ← pub mod plans; delegation; payment;
├── plans.rs            ← create_plan (pub), validate_amount (private)
├── delegation.rs       ← is_payment_allowed (pub), check_active (private)
├── payment.rs          ← collect_payment (pub), pub mod security;
└── payment/
    └── security.rs     ← verify (pub), log_check (private)
```

**The rule:** a child module's file lives inside a folder named after the parent module. `payment.rs` owns `payment/security.rs`. This is identical to how Anchor programs put `instructions/transfer.rs` and `instructions/initialize.rs` inside the `instructions/` folder.

---

### Step 6: Re-export with `pub use`

Right now a client must know the full path `payment::security::verify`. In a real program, you want the clean interface exposed from `lib.rs` — callers should not need to know the internal structure.

Add a `pub use` to `lib.rs`:

```rust
pub mod plans;
pub mod delegation;
pub mod payment;

pub use payment::collect_payment;
pub use plans::create_plan;
```

Now add a third test that uses the re-exported names directly:

```rust
    #[test]
    fn test_via_reexport() {
        let plan_ok = create_plan(500_000, 7);
        assert!(plan_ok);

        let collected = collect_payment("subscriber_wallet_xyz", 500_000);
        assert!(collected);
    }
```

Run `cargo test`. All three tests pass.

**What this means:**
- `pub use payment::collect_payment;` — brings `collect_payment` to the crate's top level AND makes it accessible to external callers. They can call `collect_payment(...)` without knowing it lives inside the `payment` module.
- This is exactly how Anchor exposes instruction handlers. `lib.rs` uses `pub use` so the generated client code can call handlers by name without traversing the full internal path.

---

## What Your Project Looks Like

```
subscription_contract/
├── Cargo.toml
└── src/
    ├── lib.rs              ← declares modules, pub use re-exports
    ├── plans.rs            ← create_plan (pub), validate_amount (private)
    ├── delegation.rs       ← is_payment_allowed (pub), check_active (private)
    ├── payment.rs          ← collect_payment (pub), pub mod security;
    └── payment/
        └── security.rs     ← verify (pub), log_check (private)
```

Compare this to a real Anchor subscription program:

```
src/
├── lib.rs                      ← pub mod instructions; pub mod state; pub mod errors;
├── instructions.rs             ← pub mod create_plan; pub mod subscribe; pub mod collect;
└── instructions/
    ├── create_plan.rs          ← pub fn handler(...)
    ├── subscribe.rs            ← pub fn handler(...)
    └── collect_payment.rs      ← pub fn handler(...)
```

The shape is identical. Your `payment/security.rs` is the same pattern as `instructions/collect_payment.rs`. Your `lib.rs` `pub use` lines are the same as Anchor's instruction re-exports.

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| `pub mod security;` in `payment.rs` but file in `src/security.rs` | Error: file not found | File must be in `src/payment/security.rs` — child files live in a parent-named folder |
| `pub mod security { ... }` with curly brackets after creating the file | Rust uses the inline body, ignores the file | Use semicolon: `pub mod security;` |
| `pub mod security;` but folder not created | Error: file not found | Create `src/payment/` folder first |
| `pub use` without `pub` | `use` is local only — external callers can't see it | Add `pub` before `use` |
| Calling `log_check` from `payment.rs` | Error: function is private | Private to `security` module only — by design |

---

## Stretch Challenge

Add a `subscription_contract` test that simulates a failed payment:

1. Call `create_plan(0, 30)` — a plan with zero lamports. Assert it returns `false`.
2. Call `collect_payment("", 1_000_000)` — empty subscriber. Assert it returns `false`.
3. Call `payment::security::verify("valid_wallet", 0)` — zero amount. Assert it returns `false`.

Each of these exercises a different private check. You are testing that the security module blocks bad inputs — the same tests a contract auditor would write when reviewing an on-chain payment program.
