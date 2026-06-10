---
title: "Lesson 4 Exercise — PDAs and CPIs"
description: "Design the PDA and CPI structure for your subscription payment contract."
---

# Lesson 4 Exercise — PDAs and CPIs

---

## Exercise 1 — Design Your PDAs

Your subscription contract needs at least two PDAs. For each one, define:
- What it stores (data or just lamports?)
- What seeds you would use to derive it
- Why those seeds make sense (what makes each derived address unique?)

**PDA 1 — Subscription data account**
This account stores a subscriber's subscription state (amount, expiry, is_active).

Questions:
- What seeds uniquely identify one subscriber's subscription?
- Should the subscriber's pubkey be a seed? Why?
- What happens if two users have the same seeds?

**PDA 2 — Vault account**
This account holds the collected subscription funds before distribution.

Questions:
- Should the vault be per-plan or one vault for the whole contract?
- What seeds would you use to derive a per-plan vault?
- Who has the authority to move funds out of this vault?

---

## Exercise 2 — Map the CPIs

For each instruction, identify which CPI (if any) needs to happen and what it does:

| Instruction | CPI needed? | Which program? | What does it do? |
|---|---|---|---|
| `create_plan` | | | |
| `subscribe` | | | |
| `collect_payment` | | | |
| `cancel` | | | |

---

## Exercise 3 — Trace a Payment Collection

Walk through the `collect_payment` instruction step by step:

1. Who calls this instruction?
2. Which accounts must be passed in?
3. How does your program derive the vault PDA?
4. Your program needs to transfer SOL from the vault to a recipient. Which program handles the actual transfer?
5. How does the vault PDA "sign" the CPI without a private key?
6. What happens if the vault has insufficient funds?

---

## Stretch — Read Real Anchor Code

Find the Anchor source for the system program transfer CPI:
`anchor_lang::system_program::transfer`

Read the function signature. What parameters does it take? What does `CpiContext` contain? Map the parameters back to the concepts in this lesson.
