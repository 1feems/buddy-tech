# Bounty Source Material — Solana Native Subscriptions & Allowances

> Compiled 2026-06-11. Source for bounty exercise track.
> Do not generate exercises from memory — use only what is in this file.

---

## What the Bounty Asks For

**Bounty 1 — Superteam Canada**

Create a technical demo or code sample showcasing Solana Native Subscriptions and Allowances.

Requirements:
- Public GitHub repo with the code
- Clear README.md explaining the project, how to set it up, and how to run it
- Optional: demo video (highly recommended)
- AI-generated code is acceptable — high quality and effort required

Judged on: originality, code quality, usefulness, execution, clarity of documentation.

Deadline: 10 days from 2026-06-11 (due 2026-06-21).

---

## What Solana Subscriptions & Allowances Is

### The Core Problem It Solves

SPL Token only allows one delegate per token account. Approving a new delegate silently overwrites the previous one. This means a user couldn't have multiple simultaneous subscriptions or spending arrangements from the same wallet balance.

### The Solution

One level of indirection: a **Subscription Authority (SA) PDA** becomes the sole delegate for a user/mint pair, with `u64::MAX` approval. Individual Delegation PDAs sit underneath it, each enforcing specific limits and permissions.

The SPL allowance is an "all or nothing" switch. The program is the real policy engine.

### Program ID

`De1egAFMkMWZSN5rYXRj9CAdheBamobVNubTsi9avR44`

Deployed live on mainnet. Audited by Cantina/Spearbit.

---

## Three Delegation Models

| Model | Who creates it | How it works | Who can pull |
|---|---|---|---|
| Fixed delegation | Token owner | Authorize up to a total amount; optional expiry. Each transfer decrements the cap. | Delegatee only |
| Recurring delegation | Token owner | Authorize up to an amount per period. Resets each period. Skipped periods don't stack. | Delegatee only |
| Subscription plan | Merchant | Merchant publishes fixed billing terms onchain. Users subscribe. Merchant pulls each period. Terms are immutable — can't change price after users subscribe. | Plan owner + up to 4 whitelisted addresses |

---

## PDA Structure

```
SubscriptionAuthority = ["SubscriptionAuthority", user_pubkey, mint_pubkey]
Plan                  = ["plan", owner_pubkey, plan_id (u64)]
Subscription          = ["subscription", plan_pubkey, subscriber_pubkey]
Delegation            = ["delegation", subscription_authority, delegator, delegatee, nonce]
```

---

## Key Data Structures

### SubscriptionAuthority (packed)
- Discriminator (1 byte)
- User pubkey (32 bytes)
- Mint pubkey (32 bytes)
- Payer pubkey (32 bytes)
- Bump (1 byte)
- init_id (8 bytes, i64) — changes if SA is closed and recreated; invalidates old delegations

### Plan (packed, 456-byte payload)
- plan_id (u64)
- mint (pubkey)
- amount (u64) — in token base units (e.g., 5_000_000 = 5 USDC with 6 decimals)
- period_hours (u64)
- created_at (i64) — timestamp, snapshotted at subscribe time
- destinations (up to 4 pubkeys, 128 bytes) — whitelisted payment receivers
- pullers (up to 4 pubkeys, 128 bytes) — authorized payment collectors
- metadata_uri (128 bytes)

### Subscription State
- Tracks plan + subscriber via PDA derivation
- Tracks current billing period status
- Tracks cancellation state with expiry timestamp

---

## Instruction Set

Instructions use a single leading discriminator byte followed by fixed, little-endian C-packed payload (no Borsh prefixes).

| Instruction | Byte | What it does |
|---|---|---|
| INIT_SUBSCRIPTION_AUTHORITY | 0x00 | Creates SA PDA, calls SPL Approve with u64::MAX |
| CREATE_PLAN | 0x07 | Merchant publishes billing terms |
| SUBSCRIBE | 0x0B | Subscriber consents to plan terms, creates Subscription PDA |
| TRANSFER_SUBSCRIPTION | 0x0A | Merchant pulls payment for the period |

---

## Full Lifecycle (Step by Step)

1. **Fund wallets** — subscriber and merchant wallets need SOL for rent and fees
2. **Create SPL mint** — 6 decimals is standard (USDC-style)
3. **Initialize Subscription Authority** — subscriber signs; creates SA PDA; delegates u64::MAX to SA
4. **Merchant creates plan** — amount, period_hours, destinations, pullers, metadata URI
5. **Subscriber reads live plan terms** — must read current plan data including `created_at` and SA `init_id`
6. **Subscriber subscribes** — signs instruction binding those terms; creates Subscription PDA
7. **Merchant collects** — pulls `amount` per period; program enforces period cap
8. **Collection failure** — if merchant tries to collect twice in one period: `AmountExceedsPeriodLimit`

---

## Token Compatibility

Works with: SPL Token, Token-2022 (with exceptions)

**USDC** — works (plain mint)
**PYUSD** — does NOT work (permanent delegate + transfer fee extensions)

Rejected mint extensions: ConfidentialTransfer, NonTransferable, PermanentDelegate, TransferHook, TransferFee, MintCloseAuthority, Pausable

---

## SDK Options

### TypeScript
```typescript
import { SubscriptionsClient } from '@solana/subscriptions';
```
Methods: SA management, fixed/recurring delegations, plan lifecycle, subscriptions, account queries.

### Rust
Generated via Codama from the IDL. Requires pre-fetching plan terms and passing them explicitly.

**Key difference:** TypeScript SDK automatically fetches live plan terms during subscription if omitted. Rust requires manually fetching and passing expected terms.

---

## Rent Costs (recoverable on account closure)

| Action | SOL |
|---|---|
| Initialize Subscription Authority | 0.00162864 |
| Create plan | 0.00430824 |
| Subscribe | 0.00196968 |
| Fixed delegation | 0.00219240 |
| Recurring delegation | 0.00235944 |

---

## GitHub Repo

`github.com/solana-program/subscriptions`

Structure:
- `program/` — Rust/Pinocchio SBF implementation
- `clients/` — TypeScript and Rust clients
- `apps/` — Demo webapp (React 19)
- `tests/` — Integration tests
- `idl/` — Interface definition

Setup:
```bash
git clone git@github.com:solana-foundation/subscriptions.git
cd subscriptions
just setup && just build && just test-program
```

Requirements: Rust, Solana CLI, pnpm, Just, Surfpool, Node.js

---

## Design Partners Already Integrating

- Helius (RPC/data infrastructure)
- Confirmo (stablecoin payments)
- Dynamic (embedded wallets)
- Squads multisig
- Swig smart wallet

---

## What a Good Demo Looks Like (Bounty Submission)

The code sample must:
- Be public on GitHub
- Have a clear README (what it is, how to set it up, how to run it)
- Show useful execution of the subscriptions concept

Strong submissions will demonstrate at minimum:
1. Initialize a Subscription Authority
2. Merchant creates a plan
3. Subscriber subscribes
4. Merchant collects payment

Optional additions that score higher:
- Cancellation flow
- Handling `AmountExceedsPeriodLimit`
- Canadian context in the README or use case
