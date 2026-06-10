---
title: "Lesson 15 Synthesis — Anchor Framework Introduction"
description: "Key ideas from the Anchor introduction — what Anchor does, how the code is structured, and how it connects to your subscription contract."
---

# Lesson 15 Synthesis — Anchor Framework Introduction

---

## What Anchor Is

Anchor is a framework for writing Solana programs faster and with fewer bugs. It handles three things that are painful to do manually:

1. **Serialization / deserialization** — converting your Rust structs to bytes (to store on-chain) and back again. Without Anchor, you write this yourself for every account.
2. **Security checks** — Anchor automatically verifies account ownership and validates constraints. Without Anchor, you write these checks yourself for every instruction.
3. **IDL generation** — Anchor generates a JSON description of your program's interface. Your TypeScript client reads this to know what instructions and accounts exist. Without Anchor, you define your account types twice — once in Rust, once in JavaScript.

The result: four clean functions instead of one massive handler with manual parsing.

---

## The Anchor Code Structure

Every Anchor program has the same three pieces:

**1. The program module** — where your instructions live

```rust
#[program]
pub mod subscription_contract {
    use super::*;

    pub fn create_plan(ctx: Context<CreatePlan>, price: u64, interval: u64) -> Result<()> {
        // instruction logic here
        Ok(())
    }

    pub fn subscribe(ctx: Context<Subscribe>, amount: u64) -> Result<()> {
        // instruction logic here
        Ok(())
    }
}
```

Each function inside `#[program]` is one instruction. The first parameter is always a `Context<T>` — it carries all the accounts the instruction needs. After that, any custom data sent with the transaction.

**2. The context structs** — which accounts does each instruction need?

```rust
#[derive(Accounts)]
pub struct Subscribe<'info> {
    #[account(mut)]
    pub subscriber: Signer<'info>,

    #[account(
        init,
        payer = subscriber,
        space = 8 + SubscriptionAccount::INIT_SPACE,
        seeds = [b"subscription", subscriber.key().as_ref()],
        bump,
    )]
    pub subscription: Account<'info, SubscriptionAccount>,

    pub system_program: Program<'info, System>,
}
```

Each field in the struct is one account. The attributes on each field tell Anchor what to check. `init` creates it. `mut` allows modification. `seeds` + `bump` makes it a PDA.

**3. The account data structs** — what is stored on-chain

```rust
#[account]
pub struct SubscriptionAccount {
    pub subscriber:  Pubkey,
    pub plan:        Pubkey,
    pub is_active:   bool,
    pub expires_at:  i64,
    pub bump:        u8,
}
```

`#[account]` tells Anchor this struct is an on-chain account. Anchor handles the serialization automatically.

---

## Space Allocation

When you `init` an account, you must tell Anchor exactly how many bytes to allocate:

```rust
space = 8 + 32 + 32 + 1 + 8 + 1
```

| Part | Size | What it is |
|---|---|---|
| `8` | 8 bytes | Anchor discriminator — always required |
| `32` | 32 bytes | `Pubkey` (subscriber) |
| `32` | 32 bytes | `Pubkey` (plan) |
| `1` | 1 byte | `bool` (is_active) |
| `8` | 8 bytes | `i64` (expires_at) |
| `1` | 1 byte | `u8` (bump) |

If you under-allocate, the account cannot store all its data. If you over-allocate, the payer pays more rent than needed. Get it right when you create the account — you cannot resize it later without migrating.

---

## The IDL — how TypeScript talks to Rust

When you run `anchor build`, Anchor generates a JSON file called the IDL. It contains a machine-readable description of every instruction and account in your program.

The TypeScript client reads this IDL to know:
- What instructions exist and what arguments they take
- What account types exist and their field layout
- What constraints each instruction requires

Without the IDL, you would have to define all your account types in TypeScript separately. With it, you write the Rust once and the client uses it directly.

---

## The test structure

```typescript
describe("subscription-contract", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.SubscriptionContract as Program<SubscriptionContract>;

  it("creates a subscription plan", async () => {
    await program.methods
      .createPlan(new anchor.BN(1_000_000), new anchor.BN(30))
      .accounts({ /* your accounts */ })
      .rpc();
    
    const plan = await program.account.subscriptionPlan.fetch(planAddress);
    assert.equal(plan.price.toString(), "1000000");
  });
});
```

`anchor.workspace.SubscriptionContract` gives you a typed client for your program, generated from the IDL. `program.methods.createPlan(...)` calls your instruction. `.rpc()` submits the transaction.

---

## Native Solana vs Anchor — the difference

| | Native Solana | Anchor |
|---|---|---|
| Serialization | Manual, by hand | Automatic via `#[account]` |
| Security checks | Manual, by hand | Automatic via constraints |
| TypeScript types | Define twice | Generated from IDL |
| Instruction dispatch | One big function | One function per instruction |
| Lines of code | ~300 for a counter | ~40 for a counter |

Anchor does not limit what you can do — it removes the repetitive work so you can focus on what your program actually does.

---

## Connection to your subscription contract

Your contract will use every piece of this lesson:

| Anchor feature | Where you use it |
|---|---|
| `#[program]` module | `create_plan`, `subscribe`, `collect_payment`, `cancel` |
| Context structs | One per instruction, with the accounts each needs |
| `#[account]` structs | `SubscriptionPlan`, `SubscriptionAccount` |
| Space allocation | When initializing both account types |
| IDL + TypeScript client | Your test suite |
| `init` + PDA seeds | Subscriber account derived from `[b"subscription", subscriber_pubkey]` |
