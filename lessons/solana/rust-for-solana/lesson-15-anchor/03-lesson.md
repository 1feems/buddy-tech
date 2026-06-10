---
title: "Lesson 15 — Anchor Framework: Full Lesson"
description: "Worked examples from the Anchor introduction — setup, code structure, deployment, and testing."
---

# Lesson 15 — Anchor Framework: Full Lesson

---

## What Anchor Does

Anchor is not magic — it is a framework that replaces repetitive boilerplate with attributes and macros. Understanding what it replaces helps you understand what it generates.

### Before Anchor — what you had to write

```rust
pub fn process_instruction(
    program_id: &Pubkey,
    accounts: &[AccountInfo],
    instruction_data: &[u8],
) -> ProgramResult {
    // 1. Manually parse which instruction this is from instruction_data
    // 2. Manually extract each account from the accounts array
    // 3. Manually check each account is owned by the right program
    // 4. Manually deserialize each account's data
    // 5. Manually check the signer
    // 6. Run your actual logic
    // 7. Manually serialize the updated data back to bytes
    Ok(())
}
```

One function handles every instruction. You write all validation yourself. One mistake = security vulnerability.

### After Anchor — what you write instead

```rust
#[program]
pub mod my_program {
    pub fn initialize(ctx: Context<Initialize>, data: u64) -> Result<()> {
        ctx.accounts.my_account.data = data;
        Ok(())
    }

    pub fn update(ctx: Context<Update>, data: u64) -> Result<()> {
        ctx.accounts.my_account.data = data;
        Ok(())
    }
}
```

Two functions, each handling one instruction. Anchor validates accounts, handles serialization, and checks ownership before your code runs. If any check fails, your code never executes.

---

## The `#[program]` Attribute

```rust
#[program]
pub mod subscription_contract {
    use super::*;
    
    pub fn create_plan(ctx: Context<CreatePlan>, price: u64, interval: u64) -> Result<()> {
        let plan = &mut ctx.accounts.plan;
        plan.price    = price;
        plan.interval = interval;
        plan.owner    = ctx.accounts.owner.key();
        Ok(())
    }
}
```

`#[program]` marks this module as a Solana program. Anchor generates the entry point, instruction dispatch, and error handling infrastructure.

Every function inside returns `Result<()>`. If you return `Ok(())`, the instruction succeeded and changes are committed. If you return `Err(...)`, everything is rolled back.

---

## Context Structs

The context struct tells Anchor which accounts this instruction needs and what to do with each:

```rust
#[derive(Accounts)]
pub struct CreatePlan<'info> {
    #[account(
        init,
        payer = owner,
        space = 8 + SubscriptionPlan::INIT_SPACE,
    )]
    pub plan: Account<'info, SubscriptionPlan>,

    #[account(mut)]
    pub owner: Signer<'info>,

    pub system_program: Program<'info, System>,
}
```

Breaking down each field:

**`plan: Account<'info, SubscriptionPlan>`**
- `Account<'info, T>` — an account that stores data of type `T`
- `init` — create this account for the first time
- `payer = owner` — the `owner` account pays the rent
- `space = 8 + ...` — total bytes to allocate

**`owner: Signer<'info>`**
- `Signer<'info>` — this account must have signed the transaction
- `#[account(mut)]` — this account's balance will decrease (paying rent)
- Anchor automatically verifies the signature — you do not check it yourself

**`system_program: Program<'info, System>`**
- Required when creating accounts — the system program is what actually creates them on-chain

---

## Account Data Structs

```rust
#[account]
#[derive(InitSpace)]
pub struct SubscriptionPlan {
    pub price:    u64,
    pub interval: u64,
    pub owner:    Pubkey,
    pub bump:     u8,
}
```

`#[account]` tells Anchor:
- Serialize and deserialize this struct automatically
- Verify this account is owned by the current program before reading or writing

`#[derive(InitSpace)]` calculates the exact space needed so you can use `SubscriptionPlan::INIT_SPACE` in the context struct instead of calculating bytes manually.

---

## Space Calculation — doing it manually

If you are not using `InitSpace`, calculate space by summing field sizes:

```
8         — Anchor discriminator (always first, always 8 bytes)
+ 8       — u64 (price)
+ 8       — u64 (interval)
+ 32      — Pubkey (owner)
+ 1       — u8 (bump)
= 57 bytes total
```

In code: `space = 57`

Always add 8 for the discriminator. Anchor uses it to identify which account type this is — without it, Anchor cannot deserialize the account.

---

## PDA Accounts

A Program Derived Address (PDA) is an account address derived from seeds — no private key, fully owned by the program.

For the subscription contract, each subscriber's account is a PDA:

```rust
#[account(
    init,
    payer = subscriber,
    space = 8 + SubscriptionAccount::INIT_SPACE,
    seeds = [b"subscription", subscriber.key().as_ref()],
    bump,
)]
pub subscription: Account<'info, SubscriptionAccount>,
```

The seeds are `["subscription", <subscriber_pubkey>]`. This means:
- Each subscriber has exactly one subscription account per program
- The address is deterministic — both client and program can calculate it without storing it
- No private key exists — only the program can sign for it

In your instruction, save the bump:
```rust
pub fn subscribe(ctx: Context<Subscribe>, amount: u64) -> Result<()> {
    let sub = &mut ctx.accounts.subscription;
    sub.subscriber = ctx.accounts.subscriber.key();
    sub.bump       = ctx.bumps.subscription;
    sub.is_active  = true;
    Ok(())
}
```

---

## The IDL

Running `anchor build` creates `target/idl/your_program.json`. This is an automatically generated file — never edit it manually.

The IDL contains:
- All instruction names and their argument types
- All account types and their field layout
- All error codes and messages

Your TypeScript test client reads this file to provide typed methods. When you add a new instruction or change a field, rebuild to regenerate the IDL.

---

## Deployment Steps

```bash
# 1. Build
anchor build

# 2. Get your program address
solana address -k target/deploy/subscription_contract-keypair.json

# 3. Paste the address into declare_id! in lib.rs
# declare_id!("YourProgramAddressHere");

# 4. Build again (with the correct ID)
anchor build

# 5. Deploy to local validator
anchor deploy

# 6. Run tests
anchor test
```

The `declare_id!` macro at the top of your program must match your actual deployed program address. If they do not match, your program will reject all transactions.

---

## TypeScript Test Structure

```typescript
import * as anchor from "@project-serum/anchor";
import { Program } from "@project-serum/anchor";
import { assert } from "chai";

describe("subscription-contract", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.SubscriptionContract as Program<SubscriptionContract>;

  let planKeypair: anchor.web3.Keypair;

  before(async () => {
    planKeypair = anchor.web3.Keypair.generate();
  });

  it("creates a subscription plan", async () => {
    await program.methods
      .createPlan(new anchor.BN(1_000_000), new anchor.BN(30))
      .accounts({
        plan:          planKeypair.publicKey,
        owner:         provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([planKeypair])
      .rpc();

    const plan = await program.account.subscriptionPlan.fetch(planKeypair.publicKey);
    assert.equal(plan.price.toString(), "1000000");
    assert.equal(plan.interval.toString(), "30");
  });
});
```

Key parts:
- `anchor.workspace.SubscriptionContract` — gets a typed client from the IDL
- `program.methods.createPlan(...)` — calls your instruction with arguments
- `.accounts({...})` — passes the required accounts
- `.rpc()` — submits and waits for confirmation
- `program.account.subscriptionPlan.fetch(address)` — reads an account from the chain

---

## Common Errors and What They Mean

**`Error: Account discriminator mismatch`**
The account data does not match the expected account type. Usually means you are passing the wrong account to an instruction.

**`Error: ConstraintSeeds — A seeds constraint was violated`**
The PDA address in your transaction does not match what the program expects from the seeds. Recalculate the address from the same seeds.

**`Error: ConstraintMut — A mut constraint was violated`**
You are trying to modify an account that you did not mark as `#[account(mut)]`.

**`Error: AccountNotInitialized`**
The account does not exist on-chain yet. You need to call the `init` instruction first.
