---
title: "Lesson 5 Exercise — Dev and Debug Practices"
description: "Design the structure and test plan for your subscription payment contract."
---

# Lesson 5 Exercise — Dev and Debug Practices

---

## Exercise 1 — Design the Folder Structure

Sketch the complete folder structure for your subscription payment contract using the modular Anchor pattern.

Requirements:
- One file per instruction (create_plan, subscribe, collect_payment, cancel)
- A state folder for account structs
- An errors file
- A lib.rs that is clean and short

Write out the file tree — no code needed, just the structure.

---

## Exercise 2 — Write the Validation Rules

For each instruction, list every input or condition that must be validated before the instruction can proceed. Be specific — name the check and what error it should return.

**`create_plan`:**

| Check | Error if it fails |
|---|---|
| Example: price must be > 0 | `InvalidPrice` |
| | |

**`subscribe`:**

| Check | Error if it fails |
|---|---|
| | |

**`collect_payment`:**

| Check | Error if it fails |
|---|---|
| | |

**`cancel`:**

| Check | Error if it fails |
|---|---|
| | |

---

## Exercise 3 — Write the Test Plan

For each instruction, write one happy path test and two unhappy path tests. Describe what each test does — no TypeScript required, just descriptions.

Example format:

**subscribe — happy path:**
Alice subscribes with the correct amount and her subscription account is created with is_active = true.

**subscribe — unhappy path 1:**
Alice tries to subscribe with amount = 0. Expect `InvalidAmount` error.

**subscribe — unhappy path 2:**
Alice tries to subscribe but her wallet balance is below the plan price. Expect `InsufficientFunds` error.

Now write the same for `create_plan`, `collect_payment`, and `cancel`.

---

## Stretch — Debug a Failing Test

Here is a failing Anchor test. Read the error and explain what is wrong:

```
Error: AnchorError caused by account: subscription.
Error Code: ConstraintSeeds. Error Number: 2006.
Error Message: A seeds constraint was violated.
```

The test is calling `collect_payment` and passing the subscription account. The program expects:
```rust
#[account(
    seeds = [b"subscription", subscriber.key().as_ref()],
    bump,
)]
pub subscription: Account<'info, SubscriptionAccount>,
```

What is the most likely cause of this error? How would you debug it?
