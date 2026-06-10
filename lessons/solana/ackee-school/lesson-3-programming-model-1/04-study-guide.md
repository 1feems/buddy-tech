---
title: "Lesson 3 Study Guide — Programming Model I"
description: "Key terms and review questions for programs, accounts, and transactions."
---

# Lesson 3 Study Guide — Programming Model I

---

## Key Terms

| Term | Plain English definition |
|---|---|
| Program | Rust code deployed to Solana. Stateless. Runs when called by a transaction. |
| Account | Everything on Solana is an account. Holds data, lamports, and an owner. |
| Instruction | A single action to perform. Transactions contain one or more instructions. |
| Transaction | A signed bundle of instructions sent to the Solana network. |
| Stateless | Programs have no memory between calls. All state lives in accounts. |
| Entry point | The function the Solana runtime always calls first in a program. |
| Rent | The cost of storing data on-chain, paid in lamports. |
| Rent exempt | Pay 2 years of rent upfront and you never pay again. Deposit is refundable. |
| Owner | The program ID that can modify an account's data or subtract its lamports. |
| System program | The native program that owns all wallets and handles SOL transfers. |
| BPF loader | The native program that owns all deployed programs. |
| Atomicity | All instructions in a transaction succeed or all changes are rolled back. |
| Lamports | The smallest unit of SOL. 1 SOL = 1,000,000,000 lamports. |
| Pubkey | A 32-byte public key — used as the address for every account. |

---

## Review Questions

**Programs:**
1. What does "stateless" mean for a Solana program?
2. If a program has no memory between calls, where does the data go?
3. What is the entry point and who calls it?
4. Can a deployed program be modified? What do you do instead?

**Accounts:**
5. What does "everything on Solana is an account" mean?
6. What four fields does every account have?
7. What is the `owner` field and why does it matter?
8. Who is allowed to subtract lamports from an account?
9. What is rent and how do you make an account rent exempt?
10. What is the difference between a wallet account and a data account?

**Transactions:**
11. What is atomicity and why does it matter for financial programs?
12. If a transaction has three instructions and instruction 2 fails, what happens to the changes made by instruction 1?
13. Why must the sender sign a transfer transaction?

**System program:**
14. What does the system program own?
15. What happens under the hood when you send SOL using Phantom?

---

## Patterns to Recognize in Anchor Code

```rust
// Anchor instruction function — always returns Result<()>
pub fn subscribe(ctx: Context<Subscribe>, amount: u64) -> Result<()> {
    let subscription = &mut ctx.accounts.subscription;
    subscription.amount = amount;
    subscription.is_active = true;
    Ok(())
}
```
→ The function receives accounts through `ctx` (the context), modifies a data account, returns success.

```rust
// Account struct — defines which accounts this instruction needs
#[derive(Accounts)]
pub struct Subscribe<'info> {
    #[account(mut)]
    pub subscriber: Signer<'info>,

    #[account(
        init,
        payer = subscriber,
        space = 8 + SubscriptionAccount::INIT_SPACE
    )]
    pub subscription: Account<'info, SubscriptionAccount>,

    pub system_program: Program<'info, System>,
}
```
→ `init` = create a new account. `payer` = who pays the rent. `space` = how many bytes to allocate. The system program must be included because Anchor uses it to create the account.

---

## The Mental Model

Draw this from memory after studying:

```
User
  ↓ signs and sends
Transaction
  ↓ contains
Instructions (1, 2, 3 ... run in order)
  ↓ each calls
Program (stateless Rust code at a fixed address)
  ↓ reads and writes
Accounts (key-value pairs: public key → data, lamports, owner)
```

If you can explain this chain in plain English, you understand the Solana programming model.
