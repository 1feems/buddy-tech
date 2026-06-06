# Topic Profile — AI

**Version:** 1.0 — 2026-06-06

---

## Overview

The AI topic runs two jobs in parallel: one internal, one external. They have different audiences, purposes, and default agents. The orchestrator reads user intent to determine which job this session is doing.

---

## Two Jobs

### Internal — Improving the Buddy Tech Pipeline

**Audience:** The project itself (the founder + Claude).

**Purpose:** Apply what's learned from AI transcripts directly to the Buddy Tech pipeline — new techniques, workflow improvements, system design decisions.

**Tone:** Direct and practical. "Here's what we should do and why."

**Default agent:** Education Asset Agent → Apply Note format

**Output:** `buddy-tech/docs/applied/`

**When to use this job:** When an AI transcript or article has something that could improve the pipeline — a new orchestration pattern, a prompting technique, a tooling decision.

---

### External — Practitioners Staying Relevant

**Audience:** Practitioners (builders, founders, developers) who want to stay current — what's happening in AI, how it changes their workflow, what's worth building with.

**Purpose:** Cut through noise. Tell practitioners what matters and why. Give them the frame, not just the facts.

**Tone:** Opinionated. "Here's what matters and why." No hedging. No academic neutrality.

**Default agent:** Social Agent or Video Agent

**Output:** `content/` (social and video track)

**When to use this job:** When an AI transcript or article is primarily about the ecosystem, tooling trends, or workflow shifts — not a Buddy Tech system decision.

---

## Output Sets

### Internal (Apply Note)

| Format | Template | Location |
|---|---|---|
| Apply Note | Apply note format | `buddy-tech/docs/applied/YYYY-MM-DD-[topic].md` |

### External (Content)

| Format | Agent |
|---|---|
| Tweet or thread | Social Agent |
| Instagram post | Social Agent |
| YouTube script | Video Agent |
| Short video outline | Video Agent |

---

## Templates

- Internal: Apply note format (inline — see existing examples in `docs/applied/`)
- External: Practitioner lesson template at `templates/PRACTITIONER-LESSON-TEMPLATE.md`

---

## Output Locations

| Job | Output Path |
|---|---|
| Internal | `buddy-tech/docs/applied/` |
| External — social | `content/scripts/instagram/` or `content/` |
| External — video | `content/scripts/youtube/` |

---

## Feedback Signals

- **Internal:** Did this lead to a shipped system improvement? → Apply Note quality and specificity
- **External:** Social engagement, video watch time → topic selection, angle, format
