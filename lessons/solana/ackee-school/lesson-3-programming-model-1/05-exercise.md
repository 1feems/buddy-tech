---
title: "Lesson 3 Exercise — Programming Model I"
description: "Map the Solana programming model onto your subscription payment contract."
---

# Lesson 3 Exercise — Programming Model I

No code editor needed for this exercise. These are design and mapping exercises to build the mental model before writing Anchor code.

---

## Exercise 1 — Map the Flow

Your subscription payment contract will have four instructions: `create_plan`, `subscribe`, `collect_payment`, `cancel`.

For each instruction below, fill in:
- Who sends the transaction?
- Which accounts does the instruction read?
- Which accounts does the instruction write?
- What could cause the instruction to fail (and roll back)?

**`create_plan`** — the contract owner sets up a new subscription plan with a price and interval.

**`subscribe`** — a user subscribes to a plan, creating a subscription data account and paying rent.

**`collect_payment`** — the contract owner collects the next payment from an active subscriber.

**`cancel`** — a subscriber cancels their subscription.

---

## Exercise 2 — Design the Subscription Data Account

Using what you know about accounts (data, executable, lamports, owner), answer:

1. What fields does the `SubscriptionAccount` need to store? List each field and its Rust type.
2. Who should the `owner` of this account be — the subscriber's wallet, or your program?
3. Who pays the rent to create this account — the subscriber or your program?
4. What happens to the account's lamports when the subscriber cancels?

---

## Exercise 3 — Trace a Subscribe Transaction

A user named Alice wants to subscribe to your payment plan. Walk through what happens step by step:

1. What does Alice's wallet app do first?
2. What accounts must be included in the transaction?
3. The Solana runtime calls your program's entry point. What happens next?
4. Your subscribe instruction creates a new data account. Which native program creates it?
5. Who signs the transaction and why?
6. If the subscribe instruction fails (e.g. Alice has insufficient funds), what happens to the data account that was being created?

---

## Stretch — Write the TypeScript Transfer

Using the TypeScript snippet from the lesson, write (or sketch) the code that:
1. Connects to devnet
2. Creates a transfer of 0.05 SOL from a sender to your program's vault account
3. Sends the transaction

You can use the Solana Playground (beta.solpg.io) to run it if you have test SOL.
