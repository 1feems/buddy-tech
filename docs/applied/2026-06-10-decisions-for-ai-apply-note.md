# Apply Note — BDD, ADR, PRD, WTF: Capturing Decisions for Humans and AI Alike

> Date: 2026-06-10
> Source: `pipeline/transcripts/ai/cleaned/bdd-adr-prd-wtf-decisions.txt`
> Speaker: Michal Cichra, Safe Intelligence
> Synthesis: `lessons/ai/bdd-adr-prd-wtf/02-synthesis.md`
> Track: AI

---

## What I Learned

The core argument: humans and LLMs both have limited context — people forget, context compacts, team members leave. The solution is to write decisions down in structured, machine-readable ways (ADRs, PRDs, BDD scenarios) and enforce them automatically (git hooks, linters, CI). An agent that violates a rule gets rejected, linked to the document that explains the rule, reads it, and fixes the problem. The decisions survive context compaction because they are in files, not conversation history.

---

## How It Maps to This Project

Buddy Tech already uses several of these patterns, but unevenly.

| Tool | What we have | What's missing |
|---|---|---|
| PRD | `docs/superpowers/specs/2026-06-03-product-requirements.md` — solid but stale | Needs updating after each significant session |
| ADRs | Rules in `CLAUDE.md` (AI Development Governance section) | No WHY behind any rule — just mandates. No enforcement loop. |
| PRD (per feature) | `docs/tasks/` — task files act as mini-PRDs | Not consistently used — some work starts without one |
| BDD | None | Pipeline has no human-readable executable specs |
| Design system | `templates/` — canonical templates for all content types | Strong. This IS the content design system. Already well enforced. |
| Enforcement loop | CLAUDE.md is read at session start | No automated rule checking — violations only caught if Claude notices |
| Context survival | HANDOFF.md + AGENTS.md + SOUL.md | Good. These survive compaction. But rules in CLAUDE.md have no WHY — if Claude forgets the rule, there's no reason to look it up. |

The biggest gap is **ADRs**: the rules in `CLAUDE.md` are mandates without reasoning. "No duplicate pages" — why? If a new Claude session doesn't know the reason, it won't look it up.

---

## Recommendations

| # | Recommendation | Affects | Priority |
|---|---|---|---|
| 1 | Add WHY to each governance rule in `CLAUDE.md` — one sentence per rule explaining the incident or reason behind it | `CLAUDE.md` AI Development Governance section | High |
| 2 | Create `docs/adrs/` folder — move significant architectural decisions out of CLAUDE.md bullets into proper ADR files (rule + why + enforcement) | New folder `docs/adrs/` | Medium |
| 3 | Add a task file to `docs/tasks/` for any meaningful new piece of work before starting — treat it as a mandatory mini-PRD | `docs/tasks/` workflow | Medium |
| 4 | Update the product PRD at the end of each session (or once per significant milestone) — it should reflect what is actually built | `docs/superpowers/specs/2026-06-03-product-requirements.md` | Medium |
| 5 | Add BDD-style scenarios to the pipeline docs — plain English descriptions of what should happen when a transcript is dropped, when lesson pages complete, when an asset is queued | `pipeline/PIPELINE.md` or `docs/AGENT-COORDINATION.md` | Low |

---

## Decision

- [x] Apply now — Recommendation 1: add WHY to CLAUDE.md governance rules. Small change, high value. Do this session.
- [ ] Apply later — Recommendation 2: `docs/adrs/` folder. Worth doing once the project is more stable and the rules are better understood.
- [x] Apply now — Recommendation 3: task file before starting work. Already partially in use (`docs/tasks/`). Make it a habit.
- [ ] Apply later — Recommendation 4: PRD cadence. Add to session-end checklist.
- [ ] Apply later — Recommendation 5: BDD scenarios in pipeline docs. Only worth doing when multi-agent is actually running.

---

## Notes

The talk's enforcement loop (git hooks → CI → linter → agent reads ADR → fixes → retry) assumes a codebase with automated checks. Buddy Tech is not there yet — enforcement is currently Claude reading CLAUDE.md at session start. That is enough for now. The ADR approach (write the WHY so it survives compaction) is immediately applicable without any infrastructure.

Michal's point about context compaction is directly relevant: 20–50 compacts per session is fine if decisions are written down. This validates the HANDOFF.md + AGENTS.md + SOUL.md approach. The gap is that the rules in CLAUDE.md currently have no WHY — if Claude forgets a rule, there's no reason to look it up or follow it.
