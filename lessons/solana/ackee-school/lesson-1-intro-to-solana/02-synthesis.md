---
title: "Lesson 1 Synthesis — Intro to Solana and Blockchain"
description: "Key ideas from the intro lesson, organized for study and content creation."
---

# Lesson 1 Synthesis — Intro to Solana and Blockchain

---

## What is Solana?

Solana was founded by Anatoli Yakovenko in 2017. The mainnet went live in March 2020.

The simplest description: **Solana is a decentralized globally synchronized state machine.**

Break that down:
- **State machine** — software that holds data and updates it when instructions arrive
- **Globally synchronized** — every validator has the same state; a change on one propagates to all
- **Decentralized** — the state machine runs across ~1,400 validators, not in one data center

Everything stored on Solana lives in **accounts**. Programs, wallets, token balances — all accounts.

---

## Key Numbers

| Metric | Value |
|---|---|
| True TPS (non-vote transactions) | ~800 |
| Block time | ~400 milliseconds |
| Time to finality | ~12 seconds |
| Validators | ~1,400 |
| Nakamoto coefficient | 19 (number of top validators that could collude to halt the network) |

For comparison: Bitcoin block time is 10 minutes. Solana creates a new block every 0.4 seconds.

---

## SOL and Lamports

- The token is called **SOL**
- The smallest unit is a **lamport** — like satoshis to Bitcoin
- 1 SOL = 1,000,000,000 lamports (10 to the power of 9)
- Lamports are what you actually work with in code — not SOL directly

---

## Proof of Stake vs Proof of History

Two terms people confuse:

**Proof of Stake** — Solana's consensus mechanism. Validators stake SOL to vote on which blocks are valid.

**Proof of History** — NOT consensus. A mechanism for synchronizing time across validators. It lets validators agree on the sequence of transactions without constant back-and-forth communication. Think of it as a shared clock.

---

## Three Networks

| Network | Purpose | Real money? |
|---|---|---|
| Mainnet | Production — where real users and real funds live | Yes |
| Devnet | Development — free airdropped SOL for testing | No |
| Testnet | Staging for Solana protocol features before mainnet | No |

You build on devnet. You never test financial logic with real money.

---

## Solana CLI — Key Commands

```bash
solana config get                    # see your current config (cluster, keypair)
solana config set --url devnet       # switch to devnet
solana-keygen new                    # generate a new keypair (wallet)
solana address                       # see your public key
solana airdrop 5                     # get 5 free SOL on devnet
solana balance                       # check your balance
solana transfer <pubkey> 1 --allow-unfunded-recipient   # send SOL
solana logs                          # watch live transaction logs
```

Switching clusters: use `-u d` for devnet, `-u m` for mainnet, `-u t` for testnet, `-u l` for localhost.

---

## Creating a Token on Devnet

Solana has two token programs:
- **SPL Token** — the original token standard
- **Token 2022** — extends SPL Token with native metadata support (name, symbol, URI)

To create a token with Token 2022:
```bash
spl-token create-token --program-id <token-2022-program-id> --enable-metadata
spl-token initialize-metadata <token-address> "Name" "SYMBOL" "<uri>"
```

The URI points to off-chain metadata (image, description) stored somewhere like IPFS or Arweave.

---

## The Development Workflow

1. Write your program in Rust
2. Test locally with `solana-test-validator`
3. Deploy to devnet — test with real transactions and airdropped SOL
4. Deploy to mainnet when ready

Devnet behavior is identical to mainnet except SOL has no real value and can be airdropped for free.
