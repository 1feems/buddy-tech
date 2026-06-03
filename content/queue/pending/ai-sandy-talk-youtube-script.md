# Task — YouTube Script: Multi-Agent Orchestration

**Source pages:** `docs/applied/2026-06-03-multi-agent-orchestration.md`
**Asset type:** youtube-script
**Output path:** content/scripts/youtube/
**Output filename:** multi-agent-orchestration-script.md
**Tone:** Plain English, 10th grade — smart friend explaining to someone who builds things but isn't a distributed systems engineer
**Length:** Medium — 8-10 minutes
**Added by:** Claude
**Date:** 2026-06-03

---

## Brief

Break down Sandy Bhaumik's multi-agent orchestration talk for a general audience of builders and founders. The viewer is someone thinking about using multiple AI agents in their project. They don't need the technical depth — they need to understand: why does adding more agents break things, which coordination pattern to choose, and what three things to always have in place.

---

## Key points to cover

- One agent works great. Five agents = distributed systems problem (not an AI problem)
- Two patterns: choreography (agents talk through events) vs orchestration (one coordinator runs everything) — and how to choose
- The three must-haves: immutable state, circuit breakers, compensation/rollback
- The war story: stale cache between agents caused wrong credit decisions in production
- The takeaway: build systems not demos

---

## Do not include

- Databricks / Unity Catalog / MLflow specifics — keep it tool-agnostic
- Deep code examples — describe the pattern, not the Python implementation
- The Q&A section at the end
