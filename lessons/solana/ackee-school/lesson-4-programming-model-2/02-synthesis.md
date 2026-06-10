---
title: "Lesson 4 Synthesis — PDAs and Cross-Program Invocations"
description: "PDAs and CPIs — the two concepts that make complex Solana programs possible."
---

# Lesson 4 Synthesis — PDAs and Cross-Program Invocations

---

## The Problem PDAs Solve

In Lesson 3, creating a data account required a keypair — a private key and public key. The data account's address was the keypair's public key, and you had to sign the transaction with the private key to initialize it.

This creates a problem: if every user of your program gets their own data account, you need to store all those keypairs somewhere. For a game with thousands of users, that is thousands of private keys to manage.

**PDAs solve this by making addresses deterministic and keyless.**

---

## What is a PDA?

A **Program Derived Address** is a public key with no corresponding private key. It is derived deterministically from three ingredients:

1. **Seeds** — one or more byte arrays you choose (can be empty)
2. **Program ID** — your program's address
3. **Bump** — a one-byte number (0–255) used to push the address off the elliptic curve

The math: regular public keys land ON the elliptic curve. PDAs land OFF it — intentionally. Off the curve means no private key exists. No private key means nobody can sign on behalf of this address directly.

**Why deterministic matters:** you can re-derive any PDA at any time using the same seeds and program ID. No need to store or look up addresses — just derive them on demand.

---

## The Bump

Sometimes seeds + program ID produce an address that falls on the elliptic curve. That would mean it has a private key — which defeats the purpose.

The bump handles this. Starting at 255, the algorithm adds the bump to the seeds and tries again. It keeps decrementing until it finds an address that falls off the curve. This first valid bump is the **canonical bump** and is usually stored in the data account itself.

---

## Example: Subscription Account PDA

For your subscription contract, each subscriber gets their own subscription data account. Instead of generating a keypair for each one, you derive a PDA:

```
Seeds: [subscriber_wallet_pubkey, "subscription"]
Program ID: your program
Result: a unique PDA for this subscriber's subscription data
```

Any time you need this address — to read, write, or close the account — you derive it the same way. No storage needed.

---

## How PDAs Can Sign CPIs

PDAs have no private key. They cannot sign transactions from off-chain. But inside a program, a PDA **can** authorize a Cross-Program Invocation.

The runtime trusts that if your program derived a PDA using its own program ID, it controls that PDA. So your program can "sign" a CPI on behalf of a PDA by providing the seeds that were used to derive it. The runtime verifies the derivation on the fly.

This is how your subscription contract can move funds out of a vault account (a PDA) — without anyone holding a private key to that vault.

---

## What is a Cross-Program Invocation?

A **Cross-Program Invocation (CPI)** is when one Solana program calls an instruction in another program.

Common examples:
- Your program calls the **token program** to transfer SPL tokens
- Your program calls the **system program** to transfer SOL
- Your program calls another custom program

Without CPIs, every program would have to reimplement basic operations like token transfers. CPIs let programs compose — your program builds on top of existing programs.

---

## Subscription Contract Connection

Your subscription contract needs two CPI patterns:

1. **SOL transfer CPI** — calling the system program to move lamports from the subscriber's wallet to your program's vault PDA
2. **PDA vault signing** — when distributing payments, your program signs on behalf of the vault PDA (no private key needed) to authorize moving funds out

Every subscription action that moves money uses a CPI. Your program orchestrates the logic; the system program (or token program) executes the actual transfer.
