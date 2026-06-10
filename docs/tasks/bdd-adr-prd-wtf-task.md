---
title: "Task — Process BDD/ADR/PRD/WTF Talk"
status: ready
---

# Task — Process BDD/ADR/PRD/WTF Talk

**Start here at the top of the next session when picking up this task.**

---

## Source

**File:** `pipeline/transcripts/ai/BDD, ADR, PRD, WTF: Capturing Decisions for Humans and AI Alike — Michal Cichra, Safe Intelligence .rtf`
**Speaker:** Michal Cichra, Safe Intelligence
**Topic:** How to capture decisions — for humans and for AI agents

---

## What to do

**Step 1 — Clean the transcript**
Read the RTF. Strip formatting artifacts, filler words, and speaker noise.
Save to: `pipeline/transcripts/ai/cleaned/bdd-adr-prd-wtf-decisions.txt`

**Step 2 — Build a synthesis**
From the cleaned transcript, write a synthesis page.
Save to: `lessons/solana/ackee-school/` — NO. This is an AI track source.
Save to: `lessons/ai/` — check if that folder exists first. If not, create it.
File: `lessons/ai/bdd-adr-prd-wtf/02-synthesis.md`

**Step 3 — Write an Apply Note**
This talk is directly relevant to the Buddy Tech agent pipeline — how Claude captures decisions, how the pipeline documents what it builds, how handoffs are structured.
Save to: `docs/applied/2026-06-10-decisions-for-ai-apply-note.md`

---

## What this talk is about (from the title)

- **BDD** — Behavior Driven Development: writing specs as human-readable scenarios
- **ADR** — Architecture Decision Records: documenting *why* a technical decision was made, not just what
- **PRD** — Product Requirements Document: the full spec for a feature or product
- **WTF** — presumably the gap between all of the above and what actually gets communicated

Likely very applicable to: how Buddy Tech documents pipeline decisions, how Claude reads context at session start, how agent handoffs are structured.

---

## Check before starting

- Read the RTF first before doing anything else
- Then ask the user: synthesis only, or also Apply Note? Do both unless told otherwise.
- There is already one cleaned AI transcript at `pipeline/transcripts/ai/cleaned/lesson-1-multi-agent-orchestration.txt` — use the same format
