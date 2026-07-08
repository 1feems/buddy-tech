# Practice — Solana Subscriptions Bounty

Build the bounty demo piece by piece. Each exercise adds one working part. By the end, you have a real submission.

**Language:** TypeScript (not Rust Playground — run these locally with `npx ts-node`)
**Goal:** A GitHub repo that shows the full subscription lifecycle: initialize → create plan → subscribe → collect payment.

---

## Quick reference

| Term | What it means |
|---|---|
| RPC | The connection between your code and the Solana network |
| Devnet | A test version of Solana — free SOL, no real money |
| Keypair | A wallet — a public address + a private key |
| Airdrop | Getting free SOL on devnet for testing |
| Mint | A token type (like USDC). Has a decimal precision. |
| PDA | Program Derived Address — an account the program controls, not a person |
| Subscription Authority | The PDA that holds the delegation for a user's token account |
| Lamports | The smallest unit of SOL (1 SOL = 1,000,000,000 lamports) |
| Base units | The smallest unit of a token (1 USDC = 1,000,000 base units, 6 decimals) |

---

## Setup (do this once before Exercise 1)

```bash
mkdir solana-subscriptions-demo
cd solana-subscriptions-demo
npm init -y
npm install @solana/kit @solana/subscriptions @solana/spl-token
npm install -D typescript ts-node @types/node
npx tsc --init
```

---

## Exercise 1 — Connect to Devnet

The first thing any Solana program needs is a connection to the network. On devnet you can test freely — no real money, free SOL via airdrop.

The connection is called an **RPC** (Remote Procedure Call). Think of it like a phone line between your code and Solana. Every transaction you send goes through this line.

**This code has the wrong network. Fix it so it connects to devnet instead of mainnet:**

```typescript
import { createSolanaRpc } from "@solana/kit";

async function main() {
    const rpc = createSolanaRpc("https://api.mainnet-beta.solana.com");
    const { value } = await rpc.getLatestBlockhash().send();
    console.log("Connected. Blockhash:", value.blockhash);
}

main();
```

> **Common mistake:** Never test on mainnet — transactions cost real SOL and can't be undone. Always develop on devnet first.

<details>
<summary>Answer</summary>

Change the URL to devnet:

```typescript
import { createSolanaRpc } from "@solana/kit";

async function main() {
    const rpc = createSolanaRpc("https://api.devnet.solana.com");
    const { value } = await rpc.getLatestBlockhash().send();
    console.log("Connected. Blockhash:", value.blockhash);
}

main();
```

Run with: `npx ts-node index.ts`

If it prints a blockhash, the connection works.
</details>

---

## Exercise 2 — Create Two Wallets

Every real Solana program has multiple parties. This demo needs two:

- **Merchant** — the business collecting subscription payments
- **Subscriber** — the customer paying

A wallet is a **keypair**: a public address (anyone can see it) and a private key (only you hold it). You never share the private key.

On devnet, you can request free SOL via **airdrop**. Both wallets need SOL to pay for account creation fees (called **rent**) and transaction fees.

**The subscriber wallet is created but never funded. Fix it so both wallets get 1 SOL:**

```typescript
import { createSolanaRpc, generateKeyPairSigner, address } from "@solana/kit";

async function main() {
    const rpc = createSolanaRpc("https://api.devnet.solana.com");

    const merchant = await generateKeyPairSigner();
    const subscriber = await generateKeyPairSigner();

    console.log("Merchant:", merchant.address);
    console.log("Subscriber:", subscriber.address);

    // Fund merchant
    await rpc.requestAirdrop(merchant.address, 1_000_000_000n).send();

    // TODO: fund subscriber
    console.log("Wallets ready.");
}

main();
```

<details>
<summary>Answer</summary>

Add the airdrop for the subscriber:

```typescript
import { createSolanaRpc, generateKeyPairSigner } from "@solana/kit";

async function main() {
    const rpc = createSolanaRpc("https://api.devnet.solana.com");

    const merchant = await generateKeyPairSigner();
    const subscriber = await generateKeyPairSigner();

    console.log("Merchant:", merchant.address);
    console.log("Subscriber:", subscriber.address);

    await rpc.requestAirdrop(merchant.address, 1_000_000_000n).send();
    await rpc.requestAirdrop(subscriber.address, 1_000_000_000n).send();

    console.log("Wallets ready.");
}

main();
```

`1_000_000_000n` is 1 SOL in lamports. The `n` at the end tells TypeScript this is a BigInt — required because lamport amounts can be very large numbers.
</details>

---

## Exercise 3 — Create a Token Mint

The subscription program transfers tokens — not SOL. For this demo we create our own test token that works like USDC.

A **mint** defines a token type. It has one key setting: **decimals**. Decimals control how the balance is displayed vs how it's stored.

- USDC uses 6 decimals
- 1 USDC is stored as `1_000_000` in the program
- `5_000_000` in the program = 5 USDC on screen

The program always works in **base units** (the raw number). The display number is just for humans.

**The mint is created with 0 decimals. Fix it to match USDC (6 decimals):**

```typescript
import { createSolanaRpc, generateKeyPairSigner } from "@solana/kit";
import { createMint } from "@solana/spl-token";

async function createTestMint(rpc: any, payer: any) {
    const mintKeypair = await generateKeyPairSigner();

    const mint = await createMint(
        rpc,
        payer,
        payer.address,   // mint authority
        null,            // freeze authority
        0                // ← wrong: should match USDC decimals
    );

    console.log("Mint created:", mint);
    return mint;
}
```

> **Common mistake:** Using the wrong decimal count means your payment amounts will be off. `5` base units with 0 decimals = 5 tokens. `5` base units with 6 decimals = 0.000005 tokens. Always match decimals to the token you're mimicking.

<details>
<summary>Answer</summary>

Change the last argument from `0` to `6`:

```typescript
const mint = await createMint(
    rpc,
    payer,
    payer.address,
    null,
    6    // ← 6 decimals, same as USDC
);
```
</details>

---

## Exercise 4 — Initialize the Subscription Authority

Before a subscriber can subscribe to anything, they need to set up a **Subscription Authority (SA)**. This is a PDA (Program Derived Address) — an account the program controls on their behalf.

Think of it like this: instead of giving the merchant direct access to your wallet, you create a locked box that sits between your wallet and the merchant. The box holds the delegation. The merchant can only take what the box allows.

The SA is created once per user per token. After this, the user can subscribe to any plan that uses the same token without re-approving.

The SDK handles the PDA derivation automatically. You just need to tell it which token and which user.

**The subscriber is missing as the signer. Fix it:**

```typescript
import { createClient, address } from "@solana/kit";
import { subscriptionsProgram } from "@solana/subscriptions";

async function initSA(client: any, merchant: any, subscriber: any, mint: string, subscriberAta: string) {
    await client.subscriptions.instructions
        .initSubscriptionAuthority({
            tokenMint: address(mint),
            userAta: address(subscriberAta),
            tokenProgram: address("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"),
            // TODO: who must sign this instruction?
        })
        .sendTransaction();

    console.log("Subscription Authority initialized.");
}
```

> **Why the subscriber must sign:** Setting up the SA gives the program delegation rights over the subscriber's tokens. Solana requires the token owner to explicitly approve this — otherwise anyone could delegate your tokens without your permission.

<details>
<summary>Answer</summary>

The subscriber is the one authorizing the delegation, so they must sign:

```typescript
await client.subscriptions.instructions
    .initSubscriptionAuthority({
        tokenMint: address(mint),
        userAta: address(subscriberAta),
        tokenProgram: address("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"),
        user: subscriber,    // ← subscriber signs — they own the tokens
    })
    .sendTransaction();
```
</details>

---

## Exercise 5 — Create a Subscription Plan

The merchant publishes a **plan** — the billing terms. Once published, these terms are locked. The merchant cannot change the price or period after subscribers have joined. This protects subscribers from surprise price changes.

A plan has three key values:
- `amount` — how much to charge, in **base units**
- `periodHours` — how often to charge (in hours)
- `destinations` — which token accounts can receive the payment

For this demo: charge 5 USDC every 30 days.
- 30 days = 720 hours
- 5 USDC = `5_000_000` base units (6 decimals)

**The amount is wrong — it will charge 5 base units (0.000005 USDC) instead of 5 USDC. Fix it:**

```typescript
async function createPlan(client: any, merchant: any, merchantAta: string, mint: string) {
    await client.subscriptions.instructions
        .createPlan({
            planId: 1n,
            tokenMint: address(mint),
            amount: 5n,              // ← wrong: this is 0.000005 USDC, not 5 USDC
            periodHours: 720n,
            destinations: [address(merchantAta)],
            pullers: [merchant.address],
            metadataUri: "https://example.com/plan.json",
        })
        .sendTransaction();

    console.log("Plan created.");
}
```

<details>
<summary>Answer</summary>

Multiply by 1_000_000 to convert to base units:

```typescript
amount: 5_000_000n,    // ← 5 USDC with 6 decimals
```

The `n` makes it a BigInt. The program requires BigInt for all token amounts.
</details>

---

## Exercise 6 — Subscribe to the Plan

The subscriber reads the plan's live terms and locks them in by subscribing. This is called **consent** — the subscriber is saying "I agree to exactly these terms."

The program captures a fingerprint of the plan at the time of subscription:
- The amount
- The period
- The `createdAt` timestamp

This fingerprint protects the subscriber. If the merchant tries to update the plan later, existing subscribers keep the old terms. The merchant would need to create a new plan.

**The `createdAt` is hardcoded to `0` instead of being read from the live plan. Fix it:**

```typescript
import { fetchPlansForOwner } from "@solana/subscriptions";

async function subscribeToPlan(client: any, subscriber: any, merchant: any, mint: string) {
    // Read the live plan from the network
    const plans = await fetchPlansForOwner(client, merchant.address);
    const plan = plans[0];

    await client.subscriptions.instructions
        .subscribe({
            plan: plan.address,
            tokenMint: address(mint),
            expectedAmount: plan.data.amount,
            expectedPeriodHours: plan.data.periodHours,
            expectedCreatedAt: 0n,    // ← wrong: should come from the live plan
        })
        .sendTransaction();

    console.log("Subscribed.");
}
```

> **Why this matters:** If `expectedCreatedAt` doesn't match what's actually on the plan, the program rejects the transaction. It's a safety check — you can't subscribe to a plan you haven't actually read.

<details>
<summary>Answer</summary>

Read `createdAt` from the fetched plan data:

```typescript
expectedCreatedAt: plan.data.createdAt,    // ← read from live plan, not hardcoded
```
</details>

---

## Exercise 7 — Collect Payment

The merchant pulls the payment. The program checks two things:
1. Is the merchant in the plan's `pullers` list?
2. Has this period already been paid?

If the merchant tries to collect twice in one period, the program throws `AmountExceedsPeriodLimit`.

**The merchant is not in the `pullers` list from Exercise 5. Go back to Exercise 5 and add the merchant to `pullers`, then run this collection:**

```typescript
import { fetchSubscriptionsForUser } from "@solana/subscriptions";

async function collectPayment(client: any, merchant: any, subscriber: any, mint: string, merchantAta: string, subscriberAta: string) {
    const subscriptions = await fetchSubscriptionsForUser(client, subscriber.address);
    const subscription = subscriptions[0];

    await client.subscriptions.instructions
        .transferSubscription({
            subscription: subscription.address,
            subscriberAta: address(subscriberAta),
            destinationAta: address(merchantAta),
            tokenMint: address(mint),
            tokenProgram: address("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"),
        })
        .sendTransaction();

    console.log("Payment collected.");
}
```

> **Fix required in Exercise 5:** In `createPlan`, the `pullers` array must include the merchant's address. If it doesn't, this collection will fail with an authorization error. Go back and add `merchant.address` to the `pullers` array before running this.

<details>
<summary>Answer</summary>

In Exercise 5, update pullers:
```typescript
pullers: [merchant.address],    // ← merchant must be here to collect
```

Then run the collection. You should see "Payment collected." in the terminal.

If you try to run it a second time immediately, the program will throw `AmountExceedsPeriodLimit` — you can only collect once per period (720 hours in this demo).
</details>

---

## Exercise 8 — Write the README

The README is half the bounty submission. Judges read it before they look at the code. A working demo with a bad README scores poorly.

**Fill in the blanks in this template using the actual project you built in Exercises 1–7:**

```markdown
# Solana Subscriptions Demo

## What This Is

A working code demo showing ___. Built for the Superteam Canada bounty.

The demo shows the full lifecycle:
- ___
- ___
- ___
- ___

## Why It Matters

___ (one paragraph — explain why recurring payments onchain matter. What problem does this solve?)

## Setup

Requirements:
- Node.js v18+
- npm

Install:
```
npm install
```

## How to Run

```
npx ts-node ___
```

Expected output:
```
___
```
```

<details>
<summary>Answer</summary>

There's no single right answer — but here's what the blanks should say:

- **What This Is:** "a working code demo showing Solana Native Subscriptions and Allowances — how merchants can publish billing plans and automatically pull recurring payments from subscribers."
- **Lifecycle bullets:** Initialize Subscription Authority → Create Plan → Subscribe → Collect Payment
- **Why It Matters:** something like "Today, recurring payments require trusting a third party (Stripe, PayPal) to hold your bank details and process charges. With Solana subscriptions, the terms are locked onchain and transparent. Merchants can't change the price after you subscribe. You can cancel without calling anyone. The payment logic is public code, not a black box."
- **File name to run:** whatever your main TypeScript file is called
- **Expected output:** the console logs you saw when running Exercises 1–7
</details>

---

## Exercise 9 — Write Cold: Cancel a Subscription

You've seen all the pieces. Now write the cancellation flow from scratch — no starter code.

Write a function called `cancelSub` that:
- Fetches the subscriber's active subscriptions using `fetchSubscriptionsForUser`
- Calls `cancelSubscription` on the first one
- Logs "Subscription cancelled."

Use only the patterns from Exercises 1–8 and the SDK reference table below.

| What you need | Function |
|---|---|
| Fetch subscriptions | `fetchSubscriptionsForUser(client, subscriber.address)` |
| Cancel | `client.subscriptions.instructions.cancelSubscription({ subscription: address })` |

<details>
<summary>Answer</summary>

```typescript
import { fetchSubscriptionsForUser } from "@solana/subscriptions";

async function cancelSub(client: any, subscriber: any) {
    const subscriptions = await fetchSubscriptionsForUser(client, subscriber.address);
    const subscription = subscriptions[0];

    await client.subscriptions.instructions
        .cancelSubscription({
            subscription: subscription.address,
        })
        .sendTransaction();

    console.log("Subscription cancelled.");
}
```
</details>

---

## What You've Built

If you completed all 9 exercises, you have:

| File | What it does |
|---|---|
| Connect to devnet | ✅ |
| Create merchant + subscriber wallets | ✅ |
| Create a USDC-style test token | ✅ |
| Initialize Subscription Authority | ✅ |
| Merchant creates a plan (5 USDC / 30 days) | ✅ |
| Subscriber subscribes | ✅ |
| Merchant collects payment | ✅ |
| README | ✅ |
| Cancellation | ✅ |

Push to a public GitHub repo and submit the link.
