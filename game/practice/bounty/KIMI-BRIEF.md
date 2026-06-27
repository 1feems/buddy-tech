# Kimi Brief — Bounty Exercise Track
## Solana Native Subscriptions & Allowances

**Date:** 2026-06-11
**Deadline:** 2026-06-21 (10 days)
**Goal:** Build a series of exercises that teach the learner the Solana subscriptions program piece by piece — so that completing all exercises = a working bounty submission.

---

## Who the Learner Is

Non-technical founder learning Rust/Solana. Currently at: variables exercises in Rust basics. No prior programming background. Needs 10th grade plain English — every term defined before use, every analogy borrowed from the transcript where possible.

Full learner profile: `practice/learner-profile.md`

---

## What the Bounty Requires

A public GitHub repo with:
1. Working code that demonstrates Solana Native Subscriptions and Allowances
2. A clear README explaining what it is, how to set it up, how to run it
3. The code must show at minimum: initialize a Subscription Authority → create a plan → subscribe → collect payment

The submission doesn't need to be perfect. It needs to show the concept working clearly.

---

## The Approach

**Each exercise = one piece of the working demo.**

The learner works through the exercises in order. By the last exercise, they have all the pieces assembled into a runnable demo. This is not abstract drills — every exercise produces real code that goes into the final submission.

Use the **TypeScript SDK** (`@solana/subscriptions`), not raw Rust program instructions. Reasons:
- TypeScript is more readable for a non-technical learner
- The SDK handles PDA derivation and account fetching automatically
- Raw Rust instruction-building requires deep byte-level understanding the learner doesn't have yet
- The bounty accepts any code — TypeScript is valid

---

## Source of Truth

All exercises must be grounded in this file:

```
practice/bounty/SOURCE.md
```

Do not invent concepts. Every piece of code in an exercise must come from patterns described in SOURCE.md.

---

## Exercise Format

Follow the EXERCISE-STYLE-GUIDE.md exactly:

```
practice/EXERCISE-STYLE-GUIDE.md
```

Every exercise must have:
1. What concept + where it fits in the demo (two sentences)
2. Goal statement — what this code does in the final submission
3. Concept explanation (2–4 sentences, plain English, analogy if possible)
4. Starter/broken code
5. Task instruction (one of the 6 allowed types)
6. Optional common-mistake callout
7. Collapsible answer with complete code + one-line explanation of the fix

---

## Exercise Sequence

Build these exercises in order. Each one adds one piece of the demo.

### Exercise 1 — Project Setup

What: Install dependencies, connect to devnet, verify the connection works.

Starter code:
```typescript
import { createSolanaRpc } from "@solana/kit";

const rpc = createSolanaRpc("https://api.devnet.solana.com");
// TODO: fetch the latest blockhash and print it to verify the connection
```

Task: Fill in the blank so it prints a blockhash to the terminal.

Why this matters: Every interaction with Solana requires an active RPC connection. If this doesn't work, nothing else will.

---

### Exercise 2 — Create a Wallet

What: Generate a merchant wallet and a subscriber wallet. Fund them via devnet faucet.

Starter code shows two wallets being generated but neither is funded.

Task: Add the faucet airdrop calls so both wallets have SOL.

Why this matters: Both parties need SOL to pay for account rent and transaction fees.

---

### Exercise 3 — Create a Token Mint

What: Create a USDC-style SPL token mint with 6 decimal places.

Explain: Token amounts in base units. 1 USDC = 1_000_000 base units. The program uses `u64` for all amounts.

Starter code has the mint creation but uses the wrong decimal value.

Task: Fix the decimal so it matches USDC (6).

Why this matters: The subscription plan amount is denominated in token base units. Wrong decimals = wrong payment amounts.

---

### Exercise 4 — Initialize the Subscription Authority

What: Create the SA PDA for the subscriber's wallet + token mint. This is the delegate that holds the u64::MAX approval.

Explain the analogy: The SA is like giving someone a master key to your house, but the individual rules for how they can use it are locked in separate envelopes (delegation PDAs). The key alone does nothing — the envelopes control what's allowed.

Starter code calls `initSubscriptionAuthority` but is missing the subscriber signature.

Task: Fix so the subscriber correctly signs the initialization.

Why this matters: The SA must be signed by the subscriber — they are authorizing the delegation. Without their signature, the program rejects it.

---

### Exercise 5 — Create a Subscription Plan

What: Merchant publishes billing terms onchain.

Key values to set:
- `amount`: 5_000_000 (5 USDC)
- `period_hours`: 720 (30 days)
- `destinations`: merchant's token account

Starter code has the plan creation but the `amount` uses the wrong base unit (it says `5` instead of `5_000_000`).

Task: Fix the amount so it represents 5 USDC correctly.

Why this matters: The program reads amount in base units. `5` means 0.000005 USDC. `5_000_000` means 5 USDC.

---

### Exercise 6 — Subscribe to the Plan

What: Subscriber reads live plan terms and subscribes, creating the Subscription PDA.

Explain: The subscriber must consent to the exact terms — amount, period, and the `created_at` timestamp. This is a fingerprint. If the merchant tries to update the plan later, old subscribers keep the old terms. They cannot be retroactively changed.

Starter code fetches the plan but passes the wrong `created_at` (hardcoded to 0).

Task: Fix so `created_at` is read from the live plan data, not hardcoded.

Why this matters: If `created_at` doesn't match the live plan's value, the subscription instruction will fail. The program uses it to verify the subscriber is consenting to the current terms.

---

### Exercise 7 — Collect Payment

What: Merchant pulls the first payment from the subscriber.

Explain: The program checks that the period hasn't already been paid. If the merchant tries to pull twice in one period, it throws `AmountExceedsPeriodLimit`.

Starter code has the collection call but is missing the merchant in the `pullers` array from Exercise 5.

Task: Go back to Exercise 5 and add the merchant pubkey to `pullers`, then re-run the collection.

Why this matters: Only addresses in `pullers` can initiate payment collection. The merchant must be there or the transfer is rejected.

---

### Exercise 8 — Write the README

What: Write the README.md for the bounty submission.

Not a code exercise — a writing exercise. The README must explain:
1. What the project is (one paragraph, plain English)
2. How to set it up (numbered steps)
3. How to run it (the commands)

Starter template provided with blanks to fill in.

Task: Fill in all blanks using the actual project code built in exercises 1–7.

Why this matters: The bounty judges score on "Clarity and Presentation." A working demo with a bad README scores poorly. A clear README is half the submission.

---

### Exercise 9 — Write Cold

What: Add a cancellation flow from scratch — no starter code.

The learner writes a `cancelSubscription` call using only the SDK docs and what they've learned in exercises 1–8.

Why this matters: This tests whether they understood the lifecycle, not just copied the code. It also makes the demo more complete.

---

## Output File

Save the finished exercises to:

```
practice/bounty/02-bounty-exercises.md
```

Follow the same file format as `practice/01-variables.md`.

---

## Rules

- No invented concepts. Every code pattern must come from `practice/bounty/SOURCE.md`.
- 10th grade plain English. Define every term before using it.
- Goal before code — always state what success looks like before showing the broken starter.
- Every exercise produces real code that goes into the final submission.
- TypeScript only — do not use raw instruction bytes or Rust client for this track.
- Follow EXERCISE-STYLE-GUIDE.md for format.
