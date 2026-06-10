---
title: "Lesson 4 — PDAs and Cross-Program Invocations: Full Lesson"
description: "How PDAs work and how programs call other programs."
---

# Lesson 4 — PDAs and Cross-Program Invocations: Full Lesson

---

## Why Not Just Use Keypairs?

In Lesson 3, when creating a data account for the first time, you needed to provide a keypair — and sign the transaction with the private key. The system program used this to verify you authorized creating the account.

This works for one account. But imagine an on-chain game where each of thousands of players has a data account. You would need to generate, store, and manage thousands of keypairs. That is impractical and insecure.

PDAs eliminate this problem.

---

## Program Derived Addresses (PDAs)

A PDA is an account address that:
- Has no corresponding private key
- Is derived **deterministically** from seeds + program ID + bump
- Can only be modified by the program that derived it

**Derivation inputs:**
```
seeds      = any byte arrays you choose (e.g. user's pubkey, a static string)
program_id = your program's address
bump       = a number 0–255
```

**The result:** an address that falls OFF the elliptic curve. All regular public keys land on the elliptic curve. PDAs land off it — this is the definition of "no private key." The cryptography guarantees that if a point is off the curve, there is no scalar that maps to it.

---

## The Bump

Sometimes seeds + program ID produce a point that lands on the curve. If that happened, the PDA would have a private key — which defeats the purpose.

The bump is the solution. The algorithm:
1. Start with bump = 255
2. Try to derive the address using seeds + program_id + bump
3. If it lands on the curve: decrement bump by 1, try again
4. If it falls off the curve: done — this is the canonical bump

The canonical bump (the first valid one found) is usually stored inside the data account itself. In Anchor, it is stored automatically.

---

## Determinism Is the Power

With a regular keypair, you generate a random private key and the address is random. You have to store it somewhere to use it later.

With a PDA: given the same seeds and program ID, you always get the same address. No storage needed.

For your subscription contract:
```
PDA for Alice's subscription:
  seeds = [alice_pubkey, b"subscription"]
  program_id = your_program_id
  → always produces the same address for Alice
```

Any instruction in your program that needs Alice's subscription account can re-derive the address on the fly. No lookup table, no stored keypairs.

---

## How PDAs Sign CPIs

PDAs cannot sign transactions from off-chain (no private key). But **inside a program**, a PDA can authorize a Cross-Program Invocation.

How? The runtime trusts that a program controls any PDA derived from its own program ID. When your program provides the seeds that derive a PDA, the runtime verifies the derivation and accepts it as a valid signature.

```rust
// Signing a CPI on behalf of a PDA (Anchor syntax)
let seeds = &[b"vault", &[bump]];
let signer_seeds = &[&seeds[..]];

token::transfer(
    CpiContext::new_with_signer(
        ctx.accounts.token_program.to_account_info(),
        Transfer { from: vault, to: recipient, authority: vault_pda },
        signer_seeds,
    ),
    amount,
)?;
```

The vault PDA holds funds. Your program moves them out by providing the seeds — no private key required.

---

## Cross-Program Invocations (CPIs)

A CPI is when one Solana program calls an instruction in another program. This is how programs compose.

**Common uses:**
- Call the system program to transfer SOL
- Call the token program to transfer SPL tokens
- Call another custom program

**Without CPIs:** every program would have to reimplement token transfers, SOL movements, and everything else. CPIs allow programs to build on top of each other — like importing a library.

**In Anchor:**
```rust
// CPI to the system program — transfer SOL
use anchor_lang::system_program;

system_program::transfer(
    CpiContext::new(
        ctx.accounts.system_program.to_account_info(),
        system_program::Transfer {
            from: ctx.accounts.subscriber.to_account_info(),
            to: ctx.accounts.vault.to_account_info(),
        },
    ),
    amount_in_lamports,
)?;
```

The `?` propagates the error up if the CPI fails. If the system program rejects the transfer (insufficient funds, wrong signer), your instruction fails and the transaction rolls back.

---

## Subscription Contract — PDAs and CPIs in Practice

**Vault PDA** — your contract needs an account to hold subscription funds:
```
seeds = [b"vault", plan_id]
program_id = your_program_id
```
This vault has no private key. Only your program can move funds out of it.

**Subscription data account PDA** — each subscriber's state:
```
seeds = [b"subscription", subscriber_pubkey]
program_id = your_program_id
```
Re-derivable any time. No need to store addresses.

**Subscribe instruction flow:**
1. Derive or init the subscriber's subscription PDA
2. CPI to system program: transfer lamports from subscriber → vault PDA
3. Update subscription data account with amount, expiry, is_active = true

**Collect payment instruction flow:**
1. Derive the vault PDA
2. CPI to system program (signed by vault PDA using seeds): transfer lamports from vault → recipient
3. Update subscription data account with new expiry
