---
title: "Bonus Synthesis — How to Write Good: Technical Writing"
description: "Key ideas from Ichigo's technical writing lecture — principles for clear developer communication."
---

# Bonus Synthesis — How to Write Good: Technical Writing

**Speaker:** Evan (Ichigo), Developer Experience Engineer at Helius

---

## Why Technical Writing Matters for Solana

The Solana ecosystem had a problem: lots of beginner resources, a few advanced deep dives, almost nothing in the middle. Developers couldn't get from "Hello World" to meaningful programs without guessing at concepts that were assumed knowledge.

Good technical writing closes that gap. It creates permanent references that people can search, link, and feed into AI. It is not about page views — it is about providing value to the developer community.

The principle: **you could have a revolutionary idea, but nobody will be interested if they can't understand what you're trying to say.**

---

## George Orwell's Six Rules for Good Writing

From the 1946 essay *Politics and the English Language*. Still the best baseline for technical writing:

1. Never use a metaphor or figure of speech you have seen before — be original
2. Never use a long word where a short one will do
3. If you can cut a word, cut it
4. Never use passive voice when you can use active voice
5. Never use jargon when a plain English word exists
6. Break any of these rules rather than say something barbarous

These are a baseline, not law. Sometimes jargon is unavoidable — explain it when you use it. Sometimes the passive voice is clearer. The point is to default to simple, direct, and active.

---

## Precision Without Jargon

**Jargon alienates readers.** "Concurrent Merkle tree" means nothing to someone who doesn't know what a Merkle tree is. Explain concepts from the ground up before using the term.

**Weasel words mislead.** Words like "virtually," "helps," "fights" avoid making real claims. Be specific. Link to sources. Say what something actually does.

**Abbreviations need introductions.** Someone new to Solana does not know what PDA, CPI, or RPC mean. Define the term the first time you use it.

---

## Active vs Passive Voice

Active is clearer and more engaging:

| Passive | Active |
|---|---|
| An error message is displayed by the system | The system displays an error |
| The lamp was knocked over by Jerry | Jerry knocked over the lamp |
| Funds are transferred to the vault account | The program transfers funds to the vault account |

Active voice makes it clear who is doing what — critical for instructions and documentation.

---

## The Firedancer Article Approach

Ichigo's method for deep technical content:

1. **Explain the concept** — clear, concise definition accessible to any reader
2. **Show its importance** — why does this matter?
3. **Connect it back to the main topic** — how does this relate to what we are building?
4. **Build on it** — introduce the next concept on top of the established baseline

Each section can stand alone. Readers do not need to start from the beginning. Long articles are broken into sections that are individually useful.

**For Solana content:** before explaining PDAs, explain what an account is. Before explaining CPIs, explain what a program is. Build the baseline, then the advanced concept.

---

## Practical Takeaways for Documentation and Blog Posts

- **Clarity above all** — if in doubt, simplify
- **Explain jargon every time** — never assume the reader knows
- **Use analogies** — "a process is like an independent worker in a factory" is more useful than a technical definition alone
- **Short sentences beat long ones** — punchier, more engaging, easier to follow
- **Write for your actual reader** — a frontend dev? A protocol researcher? A new Solana user? Different audiences need different explanations
- **Get feedback before publishing** — what is obvious to you is not obvious to others
- **Iterate** — writing improves through revision, not through getting it right the first time

---

## For Your Subscription Contract Documentation

When you document your program:
- Explain what the program does in one sentence before any code
- Define every term (PDA, CPI, lamports) on first use
- Show the full flow before showing code — diagram first, then implementation
- Write the README so a developer who has never seen your code can understand it in 5 minutes
