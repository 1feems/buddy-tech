---
name: subagent-driven-development
description: Executes implementation plans by dispatching independent subagents per task with code review checkpoints. Use when generating all 16 lessons in parallel or running multi-step build tasks.
source: https://github.com/NeoLabHQ/context-engineering-kit/blob/master/plugins/sadd/skills/subagent-driven-development/SKILL.md
best-tool: Claude
token-cost: high
project-use: Parallel generation of all 16 lesson files once Lesson 1 is validated — do not use until structure is confirmed
---

# Subagent-Driven Development

## When to Use
- Generating multiple lesson files in parallel (use after Lesson 1 is validated)
- Running independent build tasks simultaneously (e.g. push all 16 lessons to Notion at once)
- Debugging multiple unrelated issues without shared state

## When NOT to Use
- Before Lesson 1 structure is confirmed — don't parallelize an unvalidated template
- For tightly coupled tasks that depend on each other's output

## Core Principle
Fresh subagent per task + code review between tasks = high quality, fast iteration without context pollution.

## Two Execution Models

### Sequential (tightly coupled tasks)
Tasks must run in order. Each subagent completes one task, gets reviewed, then the next starts.

```
Task 1 → Review → Task 2 → Review → Task 3 → Done
```

Use for: generating lessons in order when each builds on the previous.

### Parallel (independent tasks)
Multiple subagents run simultaneously on independent domains.

```
Task 1 ─┐
Task 2 ─┼─ All run simultaneously → Review together → Done
Task 3 ─┘
```

Use for: pushing all 16 lesson pages to Notion at once, or generating Phase 1 and Phase 2 lessons simultaneously.

## Workflow

1. Load the implementation plan (OUTLINE.md + COURSE.md)
2. Identify which tasks are independent vs. dependent
3. Dispatch subagents with:
   - Specific scope (exactly what to build)
   - Clear goal (exactly what done looks like)
   - No shared state with other subagents
4. Request code review after each task or group
5. Address any critical feedback before proceeding
6. Mark tasks complete before moving on

## Guardrails
- Never skip code reviews
- Never proceed with unresolved critical issues
- If a subagent hits a blocker — stop and ask, don't guess
- Use TodoWrite to track task status across subagents

## Project Application
Once Lesson 1 is generated and validated in Notion:
- Dispatch 7 subagents in parallel — one per remaining Phase 1 lesson
- Review all 7 before touching Phase 2
- Dispatch 8 subagents for Phase 2 lessons
- Final review of all 16 before publishing
