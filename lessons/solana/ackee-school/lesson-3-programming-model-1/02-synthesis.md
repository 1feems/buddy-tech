---
title: "Lesson 3 Synthesis — Programming Model I"
description: "The Solana programming model distilled — programs, accounts, and transactions."
---

# Lesson 3 Synthesis — Programming Model I

---

## The Full Flow

Everything on Solana starts with a user wanting to do something. Here is the chain:

```
User → App → Transaction → Instruction → Program → Account update
```

1. A user interacts with an app (wallet, dApp, CLI)
2. The app builds a **transaction** containing one or more **instructions**
3. The transaction is signed and sent to a Solana validator
4. The validator runs each instruction in order
5. Each instruction calls a **program**
6. The program reads and writes **accounts**
7. All changes are either committed (all instructions passed) or rolled back (any instruction failed)

---

## Programs

A program is Rust code compiled and deployed to the Solana network.

- Lives at a fixed **address** (a public key)
- **Stateless** — no data is stored inside the program between calls
- Has an **entry point** — always called by the runtime, dispatches to the right function
- Anyone can call it by sending a transaction with the right instruction

Programs are similar to normal Rust binaries. The difference: instead of a `main` function, they have an entry point that the Solana runtime calls.

Because programs are stateless, all data must live in **accounts**.

---

## Accounts

**Everything on Solana is an account.** Wallets, programs, token balances, custom data — all accounts.

Think of it as a giant key-value store:
- **Key** = a 32-byte public key (the account's address)
- **Value** = the account's contents

Every account has four fields:

| Field | What it stores |
|---|---|
| `data` | A byte array. Program code if executable, custom data if not. |
| `executable` | Boolean — is this a program or a data account? |
| `lamports` | How much SOL this account holds |
| `owner` | The program ID that owns this account (only the owner can modify data) |

**Rent:** storing data on-chain costs SOL. Pay for 2 years of rent upfront and the account becomes **rent exempt** — you never pay again. The deposit is refundable if you close the account.

**Account types:**
- **Wallet accounts** — owned by the system program, hold SOL balances
- **Data accounts** — owned by your program, store your program's state
- **Program accounts** — store executable program code, owned by the BPF loader
- **Native programs** — built-in (system program, token program, BPF loader)

---

## The System Program

The system program is the most important native program. It owns every user wallet on Solana.

When you send SOL to a friend, your wallet app creates a `transfer` instruction for the system program. The system program subtracts lamports from your account and adds them to your friend's account. It can do this because it owns both accounts.

**Only the program that owns an account can modify its data or deduct its lamports.** Anyone can increase an account's lamports by sending SOL to it.

---

## Transactions

A transaction is a signed message sent to the Solana network containing one or more instructions.

Key properties:
- **Sequential** — instructions execute in order (instruction 1, then 2, then 3)
- **Atomic** — either all instructions succeed, or all changes are rolled back
- **Authorized** — transactions are signed by the required parties (usually the payer)

If instruction 2 fails, the changes made by instruction 1 are reverted. Nothing is left in a partial state.

---

## TypeScript Transfer Example

Sending SOL programmatically from off-chain code:

```typescript
const amount = 0.01 * LAMPORTS_PER_SOL;

const transferInstruction = SystemProgram.transfer({
    fromPubkey: sender.publicKey,
    toPubkey: receiver.publicKey,
    lamports: amount,
});

const transaction = new Transaction().add(transferInstruction);
await sendAndConfirmTransaction(connection, transaction, [sender]);
```

The key points:
- Always specify lamports, never SOL directly
- `LAMPORTS_PER_SOL` is a constant — `10^9`
- The sender must sign because they are the account owner

---

## Subscription Contract Connection

Your subscription payment contract is built on these concepts:

- The **contract** is a program — deployed to a fixed address, stateless
- Subscriber data lives in **data accounts** owned by your program
- A subscriber calls your contract by sending a **transaction** with a `subscribe` instruction
- Your program reads the subscriber's wallet account (to check balance) and writes to the subscription data account
- If the payment instruction fails, the subscription state is not updated — atomicity protects the data
