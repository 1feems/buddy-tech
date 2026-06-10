---
title: "Lesson 5 Study Guide — Dev and Debug Practices"
description: "Key practices and questions for writing production-quality Solana programs."
---

# Lesson 5 Study Guide — Dev and Debug Practices

---

## Key Terms

| Term | Plain English definition |
|---|---|
| Modularization | Splitting code into separate files and modules by responsibility |
| Happy path test | A test that verifies the program works when all inputs are valid |
| Unhappy path test | A test that verifies the program fails correctly when inputs are invalid |
| Input validation | Checking that incoming data meets requirements before acting on it |
| `require!` macro | Anchor's way to assert a condition and return an error if it fails |
| Integration test | Tests the whole program end-to-end using a local Solana validator |
| Unit test | Tests a single function in isolation — no validator needed |
| Fuzz test | Provides random/unexpected inputs to find edge cases and crashes |
| `#[cfg(test)]` | Rust attribute that marks code as test-only — not compiled in production |
| `anchor test` | Runs all integration tests against a local validator |

---

## Review Questions

**Code structure:**
1. When does a flat `lib.rs` become a problem?
2. What folders does a well-structured Anchor project typically have?
3. What does `lib.rs` contain in a modular Anchor project?
4. Why should each instruction have its own file?

**Validation:**
5. Why is it dangerous to rely on frontend or backend validation?
6. Name three inputs your subscription contract should validate.
7. What is the difference between an Anchor constraint and a `require!` check?

**Testing:**
8. What is the difference between a happy path test and an unhappy path test?
9. Why are unhappy path tests more important for security?
10. What is a Rust unit test and when should you write one instead of an integration test?
11. List three unhappy path test cases for the `subscribe` instruction.
12. List three unhappy path test cases for the `collect_payment` instruction.

**Debugging:**
13. What does `ConstraintSeeds` error mean?
14. If you get `Signature verification failed`, what is the likely cause?
15. What does `AccountNotInitialized` mean and how do you fix it?

---

## Test Checklist for Subscription Contract

Use this as a reference when writing tests:

**create_plan:**
- [ ] Admin can create a plan with valid inputs
- [ ] Non-admin cannot create a plan
- [ ] Plan with zero price is rejected

**subscribe:**
- [ ] Valid subscriber can subscribe
- [ ] Duplicate subscription is handled correctly
- [ ] Zero amount is rejected
- [ ] Insufficient balance is rejected

**collect_payment:**
- [ ] Admin can collect from active subscription
- [ ] Non-admin cannot collect
- [ ] Collection fails if subscription is cancelled
- [ ] Collection fails if payment is not yet due

**cancel:**
- [ ] Subscriber can cancel their own subscription
- [ ] Non-subscriber cannot cancel someone else's subscription
- [ ] Cancelled subscription cannot be cancelled again
