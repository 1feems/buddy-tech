---
title: "Lesson 5 — Dev and Debug Practices: Full Lesson"
description: "Practical patterns for writing, structuring, and testing Solana programs."
---

# Lesson 5 — Dev and Debug Practices: Full Lesson

---

## When to Modularize

A single `lib.rs` file is fine for small programs — a few instructions, a couple hundred lines. As your program grows, a flat file becomes a maintenance problem. 1,200 lines with 20 instructions in one file means every change requires scrolling through everything.

The solution is Rust modules. Anchor programs follow a consistent folder pattern used across the Solana ecosystem:

```
programs/my-program/src/
  lib.rs                   ← declares modules, lists instruction entry points
  instructions/
    create_plan.rs
    subscribe.rs
    collect_payment.rs
    cancel.rs
  state/
    subscription_account.rs
  errors.rs
```

`lib.rs` becomes clean and short — it just declares the modules and defines thin instruction wrappers:

```rust
use anchor_lang::prelude::*;

pub mod errors;
pub mod instructions;
pub mod state;

#[program]
pub mod subscription {
    use super::*;

    pub fn create_plan(ctx: Context<CreatePlan>, price: u64) -> Result<()> {
        instructions::create_plan::handler(ctx, price)
    }

    pub fn subscribe(ctx: Context<Subscribe>, amount: u64) -> Result<()> {
        instructions::subscribe::handler(ctx, amount)
    }
}
```

Each instruction file contains the handler function AND the accounts context struct. Everything you need for one instruction is in one file.

---

## Visualize First

Before writing a line of Anchor code, draw two things:

**1. Program flow diagram**

Shows who can call which instruction and in what order. For your subscription contract:

```
Admin only:       create_plan → collect_payment
Subscriber only:  subscribe → cancel
Order matters:    subscribe must happen before collect_payment
```

This diagram tells you which constraints to write — and which tests to write. If the diagram says admin only can collect, your test must verify that a non-admin call fails.

**2. Data structure diagram**

Shows each account, what it stores, and how accounts relate. Example:

```
PlanAccount
  plan_id: u32
  price: u64
  interval: i64
  is_active: bool
  authority: Pubkey  ←── points to admin wallet

SubscriptionAccount
  subscriber: Pubkey
  plan_id: u32        ←── references PlanAccount
  amount: u64
  is_active: bool
  expires_at: i64

VaultAccount (PDA)
  lamports: u64       ←── holds collected funds, no data field
```

Draw this before initializing the Anchor project. It will save you from restructuring accounts later.

---

## Validate Everything

Your Solana program is a public API. Anyone can send any data to any instruction. There is no authentication layer above it. The only enforcement is what you write inside the program.

**Never assume:**
- That the account being passed in is the one you expect
- That amounts are positive
- That a subscription is active before collecting payment
- That the caller is authorized

**Always check:**
- Amounts are above zero
- Required conditions are met before state changes
- PDAs match the expected seeds (Anchor does this for you with `seeds` constraints)
- The right authority signed

Anchor's account constraints handle many checks automatically:

```rust
#[account(
    mut,
    has_one = subscriber,                    // subscription.subscriber must equal ctx.accounts.subscriber.key()
    constraint = subscription.is_active @ SubscriptionError::NotSubscribed,
)]
pub subscription: Account<'info, SubscriptionAccount>,
```

For business logic checks that Anchor cannot express as constraints, use `require!`:

```rust
require!(amount > 0, SubscriptionError::InvalidAmount);
require!(
    clock.unix_timestamp >= subscription.expires_at,
    SubscriptionError::PaymentNotDue
);
```

---

## Testing Strategy

**Happy path tests** verify your program works when everything is correct. Write these first — they confirm basic functionality.

**Unhappy path tests** verify your program fails correctly when inputs are wrong. These are the security tests. They are more important than happy path tests.

A rule of thumb from Ackee's auditors: **if you cannot verify that bad inputs are rejected, you cannot deploy safely.**

For the subscription contract, unhappy path tests include:
- Zero amount subscription → `InvalidAmount` error
- Collect payment before subscription exists → account not found
- Non-admin calls `collect_payment` → unauthorized error
- Expired subscription tries to use `collect_payment` → error
- Duplicate subscription attempt → error (or idempotent behavior, if intended)

**How to structure Anchor tests:**
```typescript
it("rejects zero amount subscription", async () => {
    try {
        await program.methods
            .subscribe(new BN(0))
            .accounts({ ... })
            .rpc();
        assert.fail("Should have thrown");
    } catch (err) {
        assert.include(err.message, "InvalidAmount");
    }
});
```

---

## Rust Unit Tests

Rust has a built-in test framework. Tests live directly in your source file:

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_zero_amount_rejected() {
        let result = validate_payment_amount(0);
        assert!(result.is_err());
    }

    #[test]
    fn test_valid_amount_accepted() {
        let result = validate_payment_amount(1_000_000);
        assert!(result.is_ok());
    }
}
```

Run with `cargo test`. These run instantly — no local validator needed. Use them for:
- Math and calculation functions
- State transition validation
- Pure business logic

---

## Debugging Common Errors

**`Error: Signature verification failed`**
The transaction is missing a required signer. Check your accounts context — is the required `Signer<'info>` account being passed and signed?

**`Error: insufficient funds`**
The payer account does not have enough SOL. On devnet, airdrop more SOL.

**`Error: AccountNotInitialized`**
You are passing an account that has not been created yet. Usually means you forgot `init` on the account or the PDA derivation does not match.

**`Error: ConstraintSeeds`**
The PDA you passed does not match the seeds defined in the account constraint. Re-check your seed derivation — the seeds on the client side must match the seeds in the program.

**`Error: AccountOwnedByWrongProgram`**
The account you passed is owned by a different program than expected. Common when passing the wrong account type.

---

## GitHub Workflows

Set up CI so every code push runs your test suite automatically:

```yaml
name: Anchor Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Solana
        run: |
          sh -c "$(curl -sSfL https://release.solana.com/stable/install)"
          echo "$HOME/.local/share/solana/install/active_release/bin" >> $GITHUB_PATH
      - name: Setup Anchor
        run: npm install -g @coral-xyz/anchor-cli
      - name: Run tests
        run: anchor test
```

On solo projects: catches regressions when you change shared code. On team projects: nothing merges without passing tests.
