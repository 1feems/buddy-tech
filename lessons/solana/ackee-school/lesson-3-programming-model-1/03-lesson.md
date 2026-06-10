---
title: "Lesson 3 — Programming Model I: Full Lesson"
description: "Programs, accounts, and transactions explained step by step."
---

# Lesson 3 — Programming Model I: Full Lesson

---

## How Solana Works — The Big Picture

When a user does anything on Solana, this is what happens:

1. An app creates one or more **instructions**
2. Those instructions are bundled into a **transaction**
3. The transaction is signed (to prove authorization) and sent to the network
4. A validator receives it and runs each instruction in order
5. Each instruction calls a **program** — your deployed Rust code
6. The program reads from and writes to **accounts**
7. If everything passes: changes are committed. If anything fails: everything rolls back.

This loop is the foundation of everything on Solana.

---

## Programs

A Solana **program** is Rust code that has been compiled and deployed to the network.

When you deploy a program:
- It gets a permanent address (a public key)
- It runs on every validator in the network
- It is publicly accessible — anyone can call it
- It cannot be changed (you deploy a new version with a new address)

**Programs are stateless.** This is critical. A program does not remember anything between calls. If you call a program today and again next week, the second call starts fresh — the program has no memory of the first.

This means all data must be stored somewhere else. That somewhere is **accounts**.

Every Solana program has an **entry point** — a function the Solana runtime always calls first. The entry point reads the instruction data and dispatches to the right function. Anchor handles this for you automatically.

---

## Accounts

On Solana, **everything is an account**. Wallets, programs, token balances, and your custom on-chain data — all stored in accounts.

Think of it as a database:
- The **key** is a 32-byte public key — the account's address
- The **value** is the account's contents

**Account structure:**

| Field | Type | Purpose |
|---|---|---|
| `data` | `[u8]` (byte array) | Either program bytecode (if executable) or your custom data |
| `executable` | `bool` | Is this a program or a data account? |
| `lamports` | `u64` | How much SOL this account holds |
| `owner` | `Pubkey` | Which program ID can modify this account |

**The ownership rule:** only the program whose ID matches the `owner` field can modify an account's data or subtract its lamports. Anyone can add lamports to any account — but only the owner can take them away.

---

## Rent and Rent Exemption

Storing data on the Solana blockchain costs space on every validator. You pay for this in lamports.

The mechanism:
- Accounts pay **rent** — a small amount of lamports per byte per year
- If you deposit enough to cover **2 years of rent upfront**, the account becomes **rent exempt**
- Rent exempt accounts are never charged again
- The rent deposit is **refundable** — close the account and get your lamports back

In practice: when your program creates a data account, the payer deposits enough SOL to make it rent exempt. Anchor calculates this amount automatically using the `space` parameter.

---

## Types of Accounts

**Wallet accounts** — your Phantom, Backpack, or CLI wallet. Owned by the system program. Holds SOL. No custom data.

**Data accounts** — created by your program to store state. Owned by your program. Contains whatever data your program needs.

**Program accounts** — store your compiled program bytecode. Owned by the BPF loader. Marked as executable.

**Native programs** — built into Solana. The most important:
- **System program** — owns all wallet accounts, handles SOL transfers, creates new accounts
- **Token program / Token 2022** — manages fungible tokens
- **BPF loader** — owns all deployed programs

**Sysvar accounts** — read-only accounts with network information. `Clock` contains the current timestamp. `Rent` contains the rent parameters.

---

## The System Program

The system program is the most important native program on Solana.

Every user wallet is owned by the system program. When you transfer SOL:

1. Your wallet app creates a `transfer` instruction for the system program
2. It specifies: from, to, amount in lamports
3. The instruction is signed by the sender
4. The system program validates the signature and moves the lamports

Why must the sender sign? Because the system program owns your account — it has the authority to subtract your lamports. Your signature proves you authorized the transfer. Without it, anyone could drain your wallet.

---

## Transactions

A transaction is a signed bundle of instructions sent to the Solana network.

**Sequential execution:** instructions run in order — instruction 1, then 2, then 3.

**Atomicity:** either the whole transaction succeeds, or all changes are reverted. If instruction 2 modifies an account and then instruction 3 fails, the account modification from instruction 2 is undone. Nothing is ever left in a partial state.

**Authorization:** transactions are signed by the required accounts (usually the user paying for the transaction).

A transaction contains:
- One or more instructions
- The required signatures
- The recent blockhash (to prevent replay attacks)

---

## TypeScript: Sending a Transfer

Here is what a transfer looks like in code — not using Phantom, but building it yourself:

```typescript
import {
    Connection,
    SystemProgram,
    Transaction,
    LAMPORTS_PER_SOL,
    sendAndConfirmTransaction,
} from "@solana/web3.js";

const connection = new Connection("https://api.devnet.solana.com");

// 1. Define the amount
const amount = 0.01 * LAMPORTS_PER_SOL;    // always lamports, not SOL

// 2. Create the instruction
const transferInstruction = SystemProgram.transfer({
    fromPubkey: sender.publicKey,
    toPubkey: receiver.publicKey,
    lamports: amount,
});

// 3. Build the transaction
const transaction = new Transaction().add(transferInstruction);

// 4. Send and confirm
await sendAndConfirmTransaction(connection, transaction, [sender]);
```

Ten lines. That is all a transfer requires. The complexity happens inside the system program — which you can now read and understand.

---

## From Program to Account: The Full Picture

```
BPF Loader
  └── owns → Your Program Account (executable = true, data = bytecode)
               └── owns → Your Data Account (executable = false, data = subscription state)

System Program
  └── owns → User Wallet Account (executable = false, data = empty, lamports = balance)
```

When a user subscribes:
1. They send a transaction calling your program's `subscribe` instruction
2. Your program reads their wallet account (checks balance)
3. Your program creates or updates a subscription data account
4. Your program transfers lamports from their wallet to the subscription vault account
5. If anything fails, everything rolls back
