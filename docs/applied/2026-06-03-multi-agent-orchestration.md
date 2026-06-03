# Apply Note — Multi-Agent Orchestration

> Date: 2026-06-03
> Source: `pipeline/transcripts/ai/cleaned/lesson-1-multi-agent-orchestration.txt`
> Speaker: Sandipan Bhaumik (AWS / Databricks, 18 years distributed systems)
> Track: AI

---

## What I Learned

Multi-agent coordination is a distributed systems problem, not an AI problem. The failure modes — race conditions, stale state, cascading failures — are the same as in any distributed system. There are two coordination patterns: **orchestration** (one central coordinator calls agents directly, manages state, handles retries) and **choreography** (agents coordinate through events on a message bus, no central coordinator). The right choice depends on how complex your workflow is and how much auditability you need. Three patterns prevent systems from breaking in production: **immutable versioned state** (append-only writes, never update in place), **circuit breakers** (fail fast when an agent is down), and **saga/compensation** (every agent can undo its work if something fails downstream).

---

## How It Maps to This Project

The buddy-tech pipeline is already using **orchestration** — which is the right call. `watch.mjs` is the orchestrator. Lesson Dev and Asset Dev are worker agents. Supabase is the state store. The architecture is correct.

What is missing:

| Gap | Where in buddy-tech | What Sandy recommends |
|---|---|---|
| No circuit breakers | `watch.mjs` — no retry or failure handling if Asset Dev crashes | Wrap every agent call in a circuit breaker. Fail fast, try again later. |
| Mutable state | Supabase `pipeline_status` is updated in place (PATCH) | Use append-only rows. Write a new row per state change, never update the old one. |
| No data contracts | `watch.mjs` fires Asset Dev without checking if lesson pages are actually complete | Validate before handoff — check that all expected files exist before changing status. |
| No compensation | If Asset Dev fails midway, partial content files are left behind | Each agent step should be reversible — know how to clean up if the next step fails. |
| No observability | No record of which agent ran what and when | Log every agent call — source ID, agent name, timestamp, status, output path. |

---

## Recommendations

| # | Recommendation | Affects | Priority |
|---|---|---|---|
| 1 | Add retry logic and a failure counter to `watch.mjs` — if Asset Dev fails N times on the same source, stop trying and flag it | `pipeline/watch.mjs` | High |
| 2 | Add a pre-flight check in `watch.mjs` before firing Asset Dev — verify the expected lesson pages exist on disk | `pipeline/watch.mjs` | High |
| 3 | Add a `pipeline_events` table to Supabase — one row per status change, append-only. Never PATCH the sources row again. | `supabase/migrations/` | Medium |
| 4 | Add compensation to Asset Dev — if it fails midway, delete the partial content files it already created | `pipeline/watch.mjs`, `pipeline/generate.mjs` | Medium |
| 5 | Update `AGENT-COORDINATION.md` with orchestration vs choreography decision framework and the general agent roles visual | `docs/AGENT-COORDINATION.md` | Medium |
| 6 | Add a `pipeline_log` output to every generate.mjs and watch.mjs run — source ID, agent, timestamp, result | `pipeline/generate.mjs`, `pipeline/watch.mjs` | Low |

---

## Decision

- [x] Apply now — recommendations 1 and 2 (watch.mjs hardening) go into next session's build plan
- [x] Apply later — recommendations 3, 4, and 6 go into PRD backlog (pipeline_events table, compensation, logging)
- [x] Apply now — recommendation 5 (AGENT-COORDINATION.md update) — do this session

---

## Notes

Sandy's rule for choosing orchestration vs choreography:
> "If you need to know exactly which agent made which call with what data — use orchestration. If you can't trace events through your system, choreography will destroy you."

The buddy-tech pipeline needs orchestration for the same reason financial services does: when something goes wrong, you need to know exactly what ran, in what order, with what data. Choreography would make debugging impossible at this stage.

The complexity curve he described is real: 1 agent = 0 coordination problems. 5 agents = 10+ potential failure points. The buddy-tech pipeline currently has 3 agents (Lesson Dev, Asset Dev, Apply Agent) — manageable now, but state management and circuit breakers need to be in place before a 4th or 5th agent is added.

Sandy's phrase to keep: **"Demos are easy. Systems are hard. Systems are what create value."**
