---
title: "Lesson 5 Synthesis — Best Development and Debugging Practices"
description: "The most important practices for writing production-quality Solana programs."
---

# Lesson 5 Synthesis — Best Development and Debugging Practices

---

## Modularize Your Code

A flat `lib.rs` file with 20 instructions and 1,200 lines of code is not maintainable. Real Anchor projects split code into modules.

**Recommended structure:**
```
programs/my-program/src/
  lib.rs                    ← entry point, declares modules, lists instructions
  instructions/
    create_plan.rs          ← one file per instruction
    subscribe.rs
    collect_payment.rs
    cancel.rs
  state/
    subscription_account.rs ← account structs and their methods
  errors.rs                 ← all error codes in one place
```

In `lib.rs`, instructions are thin wrappers that call the actual logic:
```rust
pub fn subscribe(ctx: Context<Subscribe>, amount: u64) -> Result<()> {
    instructions::subscribe::handler(ctx, amount)
}
```

Each instruction file contains both the handler function and its `#[derive(Accounts)]` context struct — everything in one place.

---

## Visualize Before You Write

Draw your program flow before touching code. Two diagrams that matter:

**Program flow diagram** — who can call which instruction, and in what order. Example: a subscriber cannot call `collect_payment`. Funds cannot be claimed before the plan is active. These constraints are visible in the diagram before they are written in code — and they are the basis of your test cases.

**Data flow / account structure diagram** — which accounts exist, what they store, how they relate to each other. This is also documentation for other developers (and auditors).

---

## Validate Everything Inside Your Program

**Your Solana program is public.** Anyone can send any transaction to it. There is no backend, no middleware, no firewall standing between the world and your program's instructions.

Common mistake: *"We check that in our frontend."* The frontend can be bypassed. The backend can be bypassed. The only place you can actually enforce rules is inside the program itself.

Validate every input:
- Is the amount greater than zero?
- Is the plan active?
- Is the subscriber's account the expected owner?
- Is the account being passed in the correct PDA for this user?

Anchor handles some of this automatically via account constraints (`#[account(mut)]`, `has_one`, `constraint`). But your business logic checks must be explicit in code.

---

## Test Exhaustively — Unhappy Paths Matter More

Most projects test the **happy path**: subscribe successfully, collect payment successfully, cancel successfully. These tests pass — and they tell you almost nothing about security.

What matters more: **unhappy path tests**.

Examples for the subscription contract:
- Subscribe with zero amount → must fail
- Collect payment before subscription is active → must fail
- Unauthorized user tries to collect payment → must fail
- Pass the wrong vault account into collect_payment → must fail
- Subscribe twice with the same subscriber → must fail (or update correctly)

**If you cannot test that bad inputs fail correctly, you cannot deploy safely.**

---

## Test Levels

| Level | What it tests | When to use |
|---|---|---|
| Anchor integration tests | Full program via local validator | Always — this is the baseline |
| Rust unit tests (`#[test]`) | Individual functions and methods | For math, validation logic, state transitions |
| Bankrun / BanksClient | Program logic without full validator | Faster than local validator, most features work |
| Fuzz testing | Random inputs to find unexpected crashes | Before deployment or audit |

Integration tests using `anchor test` run against a local validator. They test the whole stack. Write these for every instruction and every important constraint.

Rust unit tests live directly in your source files:
```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_payment_amount_validation() {
        assert!(validate_amount(0).is_err());
        assert!(validate_amount(1000).is_ok());
    }
}
```

---

## GitHub Workflows

Set up automated testing so every pull request runs `anchor test` automatically. Basic workflow:

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: ./scripts/setup-solana.sh
      - run: ./scripts/setup-anchor.sh
      - run: anchor test
```

Require tests to pass before merging. If you are working solo, this still catches regressions when you change something.

---

## Subscription Contract Connection

Every rule in your contract needs a test:

| Security check | What to test |
|---|---|
| Only valid subscribers can subscribe | Test that an already-subscribed address fails |
| Payment amount must match plan | Test that wrong amounts are rejected |
| Only the contract owner can collect | Test that unauthorized callers fail |
| Cancelled subscriptions cannot collect | Test that collect fails after cancel |
| Expired subscriptions must be renewed first | Test that expired state is enforced |
