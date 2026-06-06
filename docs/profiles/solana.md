# Topic Profile — Solana

**Version:** 1.0 — 2026-06-06

---

## Overview

Solana is the top-level topic. Under it are two distinct audiences and three sub-tracks. The orchestrator uses this profile to route to the right agent and apply the right tone.

---

## Two Audiences

### Builder Audience

**Who:** At the intersection of crypto + AI + agents. Technical, but needs things framed around what to build — not theory.

**Purpose:** Understand what's happening in the Solana/AI/agents ecosystem. Learn Rust because the goal is building agents on payment rails.

**Tone:**
- Practical, anchored to real programs and use cases
- Never academic
- "Here's what this means for what you're building"
- Rust concepts always connect to Anchor / Solana architecture

**Sub-tracks that use builder tone:**
- `rust-for-solana` — Rust learned for the purpose of building payable agents
- `ecosystem` — What's happening at the crypto/AI intersection

---

### Retail Audience

**Who:** Non-technical, curious about crypto and Solana projects.

**Purpose:** Plain English translations of what projects are actually doing.

**Tone:**
- Accessible, interesting
- No jargon without definition
- "Here's what this project actually does and why it matters"

**Sub-tracks that use retail tone:**
- `retail translation` — Take a project or protocol and explain it like a smart friend

---

## Sub-Tracks

| Sub-Track | Default Agent | Notes |
|---|---|---|
| `rust-for-solana` | Education Asset Agent | Fixed 5-page set. Synthesis maps Rust concept to a real Solana use case. |
| `ecosystem` | Social Agent or Video Agent | Builder lens — what's happening at the crypto/AI intersection |
| `retail translation` | Social Agent or Video Agent | Take a project/protocol and explain it for a non-technical audience |

---

## rust-for-solana — Fixed Output Set

| Page | Template |
|---|---|
| Overview | `OVERVIEW-TEMPLATE.md` |
| Synthesis | `RUST-FOR-SOLANA-SYNTHESIS-TEMPLATE.md` |
| Lesson | `PRACTITIONER-LESSON-TEMPLATE.md` |
| Study Guide | `STUDY-GUIDE-TEMPLATE.md` |
| Exercise | `EXERCISE-TEMPLATE.md` |

**Synthesis rule:** Synthesis for rust-for-solana is NOT a lesson recap. It maps the Rust concept to a Solana use case grounded in ecosystem content already studied. The lesson page is the practitioner teaching page. They are two different things.

**Exercise rule:** Every exercise must include a "your agent" section — a practical question tied to building a payable study guide agent. The subscriptions architecture is the running project thread.

---

## Output Locations

| Sub-Track | Output Path |
|---|---|
| rust-for-solana | `buddy-tech/lessons/solana/rust-for-solana/lesson-N/` |
| ecosystem | `content/` (social/video) |
| retail translation | `content/` (social/video) |

---

## Feedback Signals

- Comprehension of Rust-to-Solana connections → synthesis depth and framing
- Engagement on ecosystem content → topic selection, angle, format
- Exercise completion with "your agent" section → exercise anchoring and difficulty
