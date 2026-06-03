# Apply Note — Solana Subscriptions Program: Synthesis + Exercise Map

**Source:** Solana Foundation — Subscriptions Program launch video
**Transcript:** `pipeline/transcripts/solana/raw/subscriptions-solana.rtf`
**Added:** 2026-06-03
**Applies to:** rust-for-solana synthesis pages + exercises (Lessons 1–4, and forward)

---

## What This Is

The Solana Foundation launched a production subscription payment program. A merchant publishes a plan with pricing and billing terms. Users subscribe by accepting those terms. The merchant pulls payment each cycle. All of this happens on-chain.

This is exactly the payment architecture for the user's vision: an agent delivers a service (study guides, lesson plans, scripts) and gets paid on-chain via subscription. Rust School subscribes. The agent delivers. Payment is pulled automatically.

---

## The Architecture — What Was Built

```
User's token account
        ↓
Subscription Authority (PDA) — sole delegate, max approval
        ↓
Delegation PDAs — one per subscription, each with its own rules
        ↓
Merchant pulls payment when delegation PDA says "yes, this transfer is allowed"
```

Three delegation models:
- **Fixed** — spend up to X total tokens, optional expiry
- **Recurring** — spend up to X per period, resets each cycle, skips don't stack
- **Subscription plan** — merchant publishes terms, users subscribe, merchant pulls

Security checks on every payment pull: is the plan active? Is the user subscribed? Do they still have enough delegated tokens?

---

## How Each rust-for-solana Lesson Maps to This Architecture

### Lesson 1 — Data Types

Every field in the subscription account is a type from Lesson 1:

| Account field | Type | Why |
|---|---|---|
| Payment amount | `u64` | Lamports — no decimals, no negatives |
| Subscription active | `bool` | True or false — is this subscription live? |
| Subscriber wallet | `[u8; 32]` | A Solana wallet address |
| Expiry timestamp | `i64` | Signed — can represent past dates |
| Remaining balance (fixed delegation) | `u64` | Decrements with each transfer |

**The real example:** When Rust School subscribes to the study guide agent for $1/day, that $1 is `u64` lamports. The `is_active: bool` field tracks whether they're still subscribed.

**Exercise anchor:** Define the fields for a `StudyGuideSubscription` account. Pick the right type for each field and explain why `f64` would break the payment math.

---

### Lesson 2 — Functions

The subscription program is a set of instruction functions. Each one does one job:

| Instruction | What it does |
|---|---|
| `create_plan()` | Merchant defines the plan — amount, period, destination |
| `subscribe()` | User accepts the plan terms, delegation PDA is created |
| `collect_payment()` | Merchant pulls payment for one cycle |
| `cancel_subscription()` | User or merchant cancels, delegation PDA is closed |

Each function takes parameters (amount, wallet, period length) and returns a result — success or an error code.

**The real example:** When the agent wants to collect its study guide fee, it calls `collect_payment()`. That function checks the delegation PDA, verifies the subscription is active, and moves lamports.

**Exercise anchor:** Write the function signature for `collect_payment()`. What parameters does it need? What does it return? What happens if the subscription has been cancelled?

---

### Lesson 3 — Modules

The program is organized into modules — each with one clear job:

| Module | What it handles |
|---|---|
| Delegation logic | Creating, reading, and closing delegation PDAs |
| Subscription plans | Merchant plan creation and plan state |
| Payment collection | Pulling tokens, security checks, emitting events |
| SDK / client | TypeScript and Rust clients generated from the IDL |

**The real example:** The delegation logic module doesn't know about plans. The plan module doesn't know about payment collection. Each module has one job. This is why the program can be audited — reviewers can read one module at a time.

**Exercise anchor:** Design the module structure for your study guide agent's payment program. What goes in each module? What does each module NOT know about?

---

### Lesson 4 — Module System

The program uses an IDL (Interface Definition Language) — a JSON file that describes what the program exposes publicly. The TypeScript and Rust SDKs are both generated from this IDL automatically, so they can never go out of sync.

This is the module system in practice: the IDL is the public interface. Everything inside the modules is the private implementation. Callers only see what the IDL exposes.

**The real example:** When a developer builds a frontend for the subscriptions program, they use the generated TypeScript client. They never touch the Rust internals. The module system is what makes this possible.

**Exercise anchor:** Look at the concept of a public vs private interface. What should your agent's payment program expose publicly (so clients can subscribe and pay) and what should stay internal (so the payment logic can't be tampered with)?

---

## Exercise Rule Going Forward

Every rust-for-solana exercise should have two parts:

1. **Rust practice** — write the code, use the concept from the lesson
2. **Your agent** — apply that concept to a field, function, or module in the study guide agent's payment program

The subscriptions program is the running example. By Lesson 8, the learner should be able to look at the subscriptions program's source code and recognize every concept they've learned.

---

## Next Steps

- [ ] Update synthesis pages for Lessons 1–4 to reference this architecture (use `RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md`)
- [ ] Update exercise pages for Lessons 1–4 to add the "your agent" component
- [ ] When Lesson 5 (Ownership) is built, synthesize: who owns the subscription authority PDA? Who can close it?
- [ ] When Lesson 7 (Structs) is built, synthesize: the subscription account IS a struct — map every field
- [ ] When Lesson 8 (Enums) is built, synthesize: subscription state machine — `Active | Cancelled | Expired`
