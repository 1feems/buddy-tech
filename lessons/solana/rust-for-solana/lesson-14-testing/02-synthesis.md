---
title: "Lesson 14 Synthesis — Testing"
description: "How to test Anchor programs — the test loop, TypeScript test structure, happy and unhappy paths."
---

# Lesson 14 Synthesis — Testing

---

## The test loop

Every time you change your program:

```
anchor build → anchor deploy → run anchor test → read results
```

1. **`anchor build`** — compiles Rust, generates the IDL (interface definition)
2. **`anchor deploy`** — deploys to local validator
3. **`anchor test`** — runs TypeScript tests using the deployed program

The IDL is a JSON file that describes every instruction and account. The TypeScript client reads it to know how to call your program.

---

## Test structure

Anchor tests use the Mocha testing framework in TypeScript:

```typescript
import * as anchor from "@project-serum/anchor";
import { Program } from "@project-serum/anchor";
import { SubscriptionContract } from "../target/types/subscription_contract";

describe("subscription-contract", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.SubscriptionContract as Program<SubscriptionContract>;

  it("creates a subscription plan", async () => {
    // set up accounts
    // call instruction
    // fetch result
    // assert expected state
  });

  it("fails when price is zero", async () => {
    try {
      await program.methods.createPlan(new anchor.BN(0), /* ... */).rpc();
      assert.fail("should have failed");
    } catch (err) {
      assert.include(err.toString(), "InvalidPrice");
    }
  });
});
```

---

## Happy path vs unhappy path

**Happy path:** valid inputs, everything works, correct state after.

**Unhappy path:** invalid inputs, wrong signer, insufficient funds, expired subscription — test that the program *rejects* these correctly.

For a payment contract, unhappy paths are more important than happy paths. You want to be certain that money cannot move under invalid conditions.

---

## For your subscription contract

| Instruction | Happy path | Unhappy paths to test |
|---|---|---|
| `create_plan` | Valid price and interval → plan account created | Price = 0, interval = 0 |
| `subscribe` | Correct amount paid → subscription active | Wrong amount, plan doesn't exist |
| `collect_payment` | Active subscription → funds transferred | Inactive sub, expired sub, wrong collector |
| `cancel` | Subscriber cancels → is_active = false | Wrong signer tries to cancel |

---

## Where to study this

Full content is in **Ackee School Lesson 5 — Dev and Debug Practices**:

→ `lessons/solana/ackee-school/lesson-5-dev-debug/02-synthesis.md`
→ `lessons/solana/ackee-school/lesson-5-dev-debug/03-lesson.md`
→ `lessons/solana/ackee-school/lesson-5-dev-debug/05-exercise.md` — full test plan exercise for the subscription contract
