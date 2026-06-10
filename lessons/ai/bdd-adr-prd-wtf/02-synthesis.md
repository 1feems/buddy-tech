# BDD, ADR, PRD, WTF — Synthesis

> **Speaker:** Michal Cichra, Safe Intelligence
> **Track:** AI
> **Source:** `pipeline/transcripts/ai/cleaned/bdd-adr-prd-wtf-decisions.txt`

Read this instead of watching the recording.

---

## Overview

This is a 12-minute conference talk about a problem every team with AI hits sooner or later: nobody wrote down why things were built the way they were, and now nobody knows. The founding engineer left. The LLM's context compacted. The new hire is asking questions nobody can answer.

Michal Cichra (Safe Intelligence, previously Microsoft + Red Hat) argues that four tools — ADRs, PRDs, BDD, and design systems — solve this problem. Together with an enforcement loop, they give both humans and AI agents the context they need to keep building consistently.

---

## The Problem

Humans and LLMs share the same weakness: limited context.

- People forget why a decision was made
- LLM context compacts between sessions
- Team members leave and take institutional knowledge with them

The result: "why do we have this flow? Why is this code shaped like that?" — and no one can answer.

The five-monkeys story captures it: a team kept following a rule even after every person who knew the original reason had been replaced. No one questioned it because no one remembered why it existed.

---

## The Four Tools

### ADR — Architecture Decision Record

Writes down **WHY** a rule exists and **HOW** to enforce it.

Not a format — just text. The key ingredients:
- The rule itself
- The reason the rule exists
- How to enforce it (linting, CI checks, module restrictions)
- Which files or folders it applies to

When an agent violates a rule, it gets rejected, linked back to the ADR, reads why the rule exists, and fixes the problem. The rule enforces itself.

### PRD — Product Requirements Document

Writes down **why a feature exists**, **what problem it solves**, and **the user journey through it**.

Can be very short — just the problem, the goal, and the journey that connects them. Not only for agents: also for you, six weeks from now, when you've forgotten why you built something.

### BDD — Behavior-Driven Development

Closes the gap between "we wrote a spec" and "does it actually work that way?"

BDD uses Cucumber — human-readable scenarios that are also executable as tests:

```
Given a user has an active subscription
When the payment date arrives
Then the payment is collected and the subscription renewed
```

You can read it, review it, and understand it. It connects directly to the PRD and user journeys. And it runs as real test code — so you know if it breaks.

### Design Systems

For consistent UI with agents: document your components, define your rules, create previews.

Without this: agents generate inconsistent UI every session — a new button style here, a different color there, inline styles everywhere.

With it: agents build from the same pieces, follow the same rules, produce consistent output.

---

## The Enforcement Loop

All four tools only work if something enforces them. Michal's loop:

**Git hooks → Skills → CI → Linters**

1. Agent does work
2. Tries to commit and push
3. Git hooks run the same checks that CI runs
4. If rules are violated: rejected, linked to the relevant ADR, agent reads it, fixes it, tries again

Style and formatting are not discussions anymore — they are automated rules. Code review is for higher-level thinking.

Different work gets different skill focus in the loop — ADR skill, PRD skill, UI skill, test skill — but the loop itself never changes.

---

## On Context Compaction

Michal's sessions have 20–50 context compacts. He has no fear of it.

Why? Because the important things are written down and the agent always looks them up again. ADRs, PRDs, and skills survive compaction. Anything that only existed in conversation context does not.

This is the whole point: write the decisions down so they outlast any single context window.

---

## Key Terms

| Term | What it means |
|---|---|
| ADR | Architecture Decision Record — documents why a rule exists and how to enforce it |
| PRD | Product Requirements Document — documents why a feature exists and the user journey |
| BDD | Behavior-Driven Development — human-readable, executable specs (Cucumber) |
| Design system | A set of documented components and rules for consistent UI |
| Enforcement loop | Git hooks + CI + linters that automatically check rules on every commit |
| Cucumber | A BDD testing framework — specs written in plain English that also run as tests |
| Context compaction | When an LLM's context window is summarized — decisions only survive if written externally |

---

## Source

**Talk:** BDD, ADR, PRD, WTF: Capturing Decisions for Humans and AI Alike
**Speaker:** Michal Cichra, Safe Intelligence
**Cleaned transcript:** `pipeline/transcripts/ai/cleaned/bdd-adr-prd-wtf-decisions.txt`
**Apply Note:** `docs/applied/2026-06-10-decisions-for-ai-apply-note.md`
