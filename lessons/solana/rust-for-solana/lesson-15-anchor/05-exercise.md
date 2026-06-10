---
title: "Lesson 15 Exercise — Anchor Framework"
description: "Build the skeleton of your subscription payment contract using Anchor."
---

# Lesson 15 Exercise — Anchor Framework

---

## Exercise 1 — Define Your Account Structs

Write the two account structs for the subscription contract.

**`SubscriptionPlan`** — created by the merchant, defines the terms:
- `price` — amount in lamports (u64)
- `interval` — billing period in seconds (u64)
- `owner` — the merchant's wallet address (Pubkey)
- `bump` — the PDA bump (u8)

**`SubscriptionAccount`** — one per subscriber, tracks their status:
- `subscriber` — the subscriber's wallet address (Pubkey)
- `plan` — the plan this subscription is for (Pubkey)
- `is_active` — whether the subscription is currently active (bool)
- `expires_at` — Unix timestamp of next required payment (i64)
- `bump` — the PDA bump (u8)

Write them with the correct Anchor attributes (`#[account]`, `#[derive(InitSpace)]`). Calculate the space for each.

---

## Exercise 2 — Write the Context Structs

Write the four context structs — one per instruction:

1. **`CreatePlan`** — merchant creates a subscription plan
   - Accounts needed: the plan (init, PDA), the merchant (signer, mut), system program

2. **`Subscribe`** — user subscribes to a plan
   - Accounts needed: the plan (read-only), the subscription account (init, PDA), the subscriber (signer, mut), system program

3. **`CollectPayment`** — merchant collects a payment from an active subscription
   - Accounts needed: the subscription account (mut), the subscriber's wallet (mut), the merchant's wallet (mut)

4. **`Cancel`** — subscriber cancels their subscription
   - Accounts needed: the subscription account (mut), the subscriber (signer)

For each, think about:
- Which accounts need `mut`?
- Which accounts need `init`?
- Which accounts are PDAs (need `seeds` + `bump`)?
- Who must be a signer?

---

## Exercise 3 — Write the Instruction Stubs

Write the function signatures for all four instructions inside a `#[program]` module. No logic needed — just the signatures, context types, and `Ok(())`.

```rust
#[program]
pub mod subscription_contract {
    use super::*;

    pub fn create_plan(ctx: Context<CreatePlan>, price: u64, interval: u64) -> Result<()> {
        Ok(())
    }

    // Add subscribe, collect_payment, cancel
}
```

---

## Exercise 4 — Define Your Error Codes

Write the `ErrorCode` enum for the subscription contract. Include at least one error for each instruction:

| Instruction | At least one error |
|---|---|
| `create_plan` | Invalid price or interval |
| `subscribe` | Subscription already exists |
| `collect_payment` | Subscription inactive, subscription expired, wrong payment amount |
| `cancel` | Subscription already cancelled |

---

## Exercise 5 — Write One Test

Write a TypeScript test for the happy path of `create_plan`:

1. Generate a keypair for the plan account
2. Call `program.methods.createPlan(price, interval).accounts({...}).rpc()`
3. Fetch the created account with `program.account.subscriptionPlan.fetch(...)`
4. Assert that `plan.price` equals the price you passed in

Then write one unhappy-path test: call `create_plan` with `price = 0` and assert that the transaction fails with the `InvalidPrice` error.

---

## Stretch — Calculate Space for Both Account Types

Without using `#[derive(InitSpace)]`, calculate the exact space for `SubscriptionPlan` and `SubscriptionAccount` by adding up each field size manually.

Remember to include 8 bytes for the Anchor discriminator.

Show your work in a table:

| Field | Type | Bytes |
|---|---|---|
| discriminator | — | 8 |
| price | u64 | 8 |
| ... | ... | ... |
| **Total** | | |
