---
title: "Lesson 15 Study Guide — Anchor Framework"
description: "Quick-reference guide for Anchor syntax, account constraints, and the test loop."
---

# Lesson 15 Study Guide — Anchor Framework

---

## The Three Pieces of Every Anchor Program

| Piece | What it does | Where it lives |
|---|---|---|
| `#[program]` module | Instructions — one function each | `lib.rs` or `instructions/` |
| `#[derive(Accounts)]` structs | Which accounts each instruction needs | Same file or `state.rs` |
| `#[account]` structs | What data is stored on-chain | `state.rs` |

---

## Account Constraints Cheat Sheet

| Constraint | What it means |
|---|---|
| `init` | Create this account for the first time |
| `payer = <field>` | This account pays the rent for init |
| `space = <bytes>` | Allocate this many bytes |
| `mut` | Allow this account to be modified |
| `seeds = [...]` | Derive a PDA from these seeds |
| `bump` | Use the canonical bump for the PDA |
| `has_one = <field>` | A field in the account data must match another account key |
| `constraint = <expr>` | Custom validation — fails with ConstraintRaw if false |
| `close = <field>` | Close this account and send rent to this destination |

---

## Account Types Cheat Sheet

| Type | What it is |
|---|---|
| `Account<'info, T>` | An account storing data of type `T` |
| `Signer<'info>` | An account that must have signed the transaction |
| `Program<'info, T>` | A program account (e.g., system program, token program) |
| `UncheckedAccount<'info>` | An account Anchor does not validate — use with caution |
| `SystemAccount<'info>` | A system-owned account (wallet, not a program account) |

---

## Space Formula

```
Total space = 8  (discriminator, always)
            + sum of all field sizes
```

| Type | Size |
|---|---|
| `u8` | 1 byte |
| `u16` | 2 bytes |
| `u32` | 4 bytes |
| `u64` | 8 bytes |
| `i64` | 8 bytes |
| `bool` | 1 byte |
| `Pubkey` | 32 bytes |
| `String` with max n chars | 4 + n bytes |
| `Vec<T>` with max n items | 4 + (n × size of T) |

---

## Instruction Function Signature

```rust
pub fn instruction_name(ctx: Context<ContextStruct>, arg1: Type, arg2: Type) -> Result<()> {
    // Access accounts
    let account = &mut ctx.accounts.some_account;
    
    // Validate inputs
    require!(arg1 > 0, ErrorCode::InvalidInput);
    
    // Modify state
    account.field = arg1;
    
    Ok(())
}
```

`ctx.accounts.<field>` — access any account from the context struct.
`&mut` — required if you are modifying the account.
`require!(<condition>, <ErrorCode>)` — revert with a specific error if condition is false.

---

## PDA Pattern

**Derive address in TypeScript:**
```typescript
const [subscriptionPda, bump] = await anchor.web3.PublicKey.findProgramAddress(
  [Buffer.from("subscription"), subscriber.toBuffer()],
  program.programId
);
```

**Verify in Anchor:**
```rust
#[account(
    seeds = [b"subscription", subscriber.key().as_ref()],
    bump,
)]
pub subscription: Account<'info, SubscriptionAccount>,
```

Seeds must match exactly between client and program.

---

## Error Code Pattern

```rust
#[error_code]
pub enum ErrorCode {
    #[msg("The subscription plan price cannot be zero")]
    InvalidPrice,
    #[msg("The subscription is not active")]
    SubscriptionInactive,
}
```

Return an error in an instruction:
```rust
require!(plan.price > 0, ErrorCode::InvalidPrice);
// or
return Err(ErrorCode::SubscriptionInactive.into());
```

---

## Anchor CLI Quick Reference

| Command | What it does |
|---|---|
| `anchor init <name>` | Create a new Anchor project |
| `anchor build` | Compile Rust, generate IDL |
| `anchor deploy` | Deploy to local validator |
| `anchor test` | Build, deploy, run TypeScript tests |
| `anchor idl init --filepath target/idl/<name>.json <program-id>` | Upload IDL to chain |

---

## Common Error Messages

| Error | Cause |
|---|---|
| `ConstraintSeeds` | PDA address doesn't match seeds |
| `ConstraintMut` | Account not marked `mut` but you tried to modify it |
| `AccountNotInitialized` | Account doesn't exist yet — call init instruction first |
| `Account discriminator mismatch` | Wrong account type passed to instruction |
| `InvalidProgramId` | Wrong program ID passed |
| `InsufficientFunds` | Payer doesn't have enough SOL for rent |

---

## The Test Loop (Every Change)

```bash
anchor build            # compile
anchor deploy           # deploy to localnet
anchor test             # build + deploy + run tests
```

When you change account structs: also recalculate space.
When you add a new instruction: add a corresponding context struct.
When tests fail with ConstraintSeeds: recalculate the PDA in TypeScript using the correct seeds.
