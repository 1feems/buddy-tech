# [Topic] — Agent Payment Synthesis

**Course:** rust-for-solana
**Lesson:** [N]
**Concept:** [One-line summary of what this lesson covers]
**Added:** [YYYY-MM-DD]

---

<!-- ============================================================
PURPOSE OF THIS PAGE

This is NOT a lesson recap. The lesson page (03-lesson.md) already covers
the concept, examples, and mental model.

This page answers one question: where does this Rust concept appear in an
agent that delivers a service and gets paid on-chain?

The learner is building toward agents that can be paid for work. Every
concept in rust-for-solana maps somewhere into that architecture.
Show them where.

BEFORE WRITING THIS PAGE — CHECK SOLANA ECOSYSTEM CONTEXT
Solana Ecosystem content directly informs synthesis pages. Before writing,
check these folders for relevant production examples:
- docs/applied/ — Apply Notes from Solana Foundation videos and program launches
- lessons/solana/ — any Solana Ecosystem study pages already built

For example: the Solana subscriptions program (docs/applied/ if processed)
maps to nearly every lesson — u64 for payment amounts, bool for subscription
status, structs for delegation accounts, PDAs for the subscription authority.
Reference real programs when they apply. If none exist yet, note the
connection as "coming — see Solana subscriptions program."

WRITING STANDARD
- Plain English, 10th grade
- Be concrete — name the actual field, instruction, or pattern
- Use the study guide agent as the running example (Rust School pays your
  agent to generate a study guide)
- If a concept's connection is indirect, say so — do not force it
============================================================ -->

---

## The Connection

[2–3 sentences. Where does this lesson's concept appear in an agent that delivers a service and receives payment on-chain? Be concrete — name the actual Rust type, function pattern, or data structure.]

---

## In Your Payable Agent

| What you learned | Where it shows up in the agent |
|---|---|
| [Concept from this lesson] | [The specific part of the payment or service architecture where it appears] |
| [Concept] | [Where it shows up] |
| [Concept] | [Where it shows up] |

---

## Example: A Client Pays Your Study Guide Agent

[Concrete scenario: Rust School wants to pay your agent to generate a study guide for their students. Walk through exactly where this lesson's concept appears in that transaction.]

**The payment account needs:**
- [Field name]: [type] — [why]
- [Field name]: [type] — [why]

**The instruction does:**
[One paragraph — what the on-chain instruction does using this lesson's concept.]

**The agent checks:**
[One paragraph — what the off-chain agent reads or verifies using this concept before doing the work.]

---

## The Building Block

> [One bold sentence: what this concept gives you toward building agents that can be paid on-chain.]
