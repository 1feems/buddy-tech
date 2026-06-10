---
title: "Lesson 4 Study Guide — PDAs and CPIs"
description: "Key terms and review questions for program derived addresses and cross-program invocations."
---

# Lesson 4 Study Guide — PDAs and CPIs

---

## Key Terms

| Term | Plain English definition |
|---|---|
| PDA | Program Derived Address. An account address with no private key, derived from seeds + program ID + bump. |
| Seeds | Byte arrays you choose to derive a PDA. Examples: a user's pubkey, a static string like "vault". |
| Bump | A number 0–255 added to seeds to push the derived address off the elliptic curve. |
| Canonical bump | The first valid bump found — the one that produces an off-curve address. Usually stored in the account. |
| Elliptic curve | The mathematical curve all regular keypairs land on. PDAs intentionally land off it. |
| Deterministic | Given the same inputs, always produces the same output. PDAs re-derived with the same seeds always give the same address. |
| CPI | Cross-Program Invocation. One Solana program calling an instruction in another program. |
| Signer seeds | The seeds provided to a CPI to authorize a PDA as a signer. |

---

## Review Questions

**PDAs:**
1. Why is a keypair approach to data accounts a problem at scale?
2. What three things are used to derive a PDA?
3. Why does a PDA not have a private key?
4. What is the bump and why is it needed?
5. Why is determinism the key advantage of PDAs over keypairs?
6. How does the runtime verify that a program has the right to control a PDA?

**CPIs:**
7. What is a Cross-Program Invocation?
8. Name two programs your subscription contract will call via CPI.
9. How does your program authorize a PDA to sign a CPI without a private key?
10. What happens to a CPI if the called program returns an error?

---

## Patterns to Recognize in Anchor Code

```rust
// PDA derivation in an account struct
#[account(
    seeds = [b"subscription", subscriber.key().as_ref()],
    bump,
)]
pub subscription: Account<'info, SubscriptionAccount>,
```
→ Anchor derives the PDA, checks it matches, and stores the bump automatically.

```rust
// Vault PDA that holds funds
#[account(
    seeds = [b"vault", plan_id.to_le_bytes().as_ref()],
    bump,
)]
pub vault: SystemAccount<'info>,
```
→ A PDA used as a SOL vault. No data stored — just lamports.

```rust
// CPI to transfer SOL — signed by PDA
let seeds = &[b"vault", plan_id.to_le_bytes().as_ref(), &[vault_bump]];
system_program::transfer(
    CpiContext::new_with_signer(
        ctx.accounts.system_program.to_account_info(),
        system_program::Transfer {
            from: ctx.accounts.vault.to_account_info(),
            to: ctx.accounts.recipient.to_account_info(),
        },
        &[seeds],
    ),
    amount,
)?;
```
→ `CpiContext::new_with_signer` tells the runtime the vault PDA is the authority. The seeds prove your program controls it.
