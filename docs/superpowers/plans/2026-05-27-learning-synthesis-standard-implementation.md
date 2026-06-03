# Learning Synthesis Standard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make transcript-based course syntheses teach a non-technical beginner step by step and apply the standard to Session 2.

**Architecture:** The pipeline and site-facing synthesis templates define one shared page shape. A repository-owned skill captures the source-fidelity and beginner-teaching workflow. Two Session 2 synthesis pages demonstrate the standard: the existing class recording and a separate Data Types and Variables transcript companion.

**Tech Stack:** Markdown content templates, Codex `SKILL.md`, local transcript files, Git/GitHub.

---

### Task 1: Canonical Synthesis Templates

**Files:**
- Modify: `pipeline/SYNTHESIS-TEMPLATE.md`
- Modify: `pipeline/SYNTHESIS-TEMPLATE.txt`
- Modify: `templates/synthesis.mdx`

- [ ] Replace the recap-oriented structure with the approved learning structure: `Overview`, `Why This Matters`, `What You Need Before Starting`, `Key Terms`, `Summary`, `Worked Examples, Step by Step`, `Key Concepts Covered`, `Common Confusions`, `Try This Before Moving On`, `Connections`, and `Source`.
- [ ] Add writing instructions requiring plain language, defined terms, slowly explained instructor examples, source fidelity, and a grounded connection to agent payment work on Solana when relevant.
- [ ] Compare the headings in all three templates and confirm they match.

### Task 2: Reusable Synthesis Skill

**Files:**
- Create: `lessons/rust-school/skills/creating-learning-syntheses/SKILL.md`

- [ ] Define the trigger as creating or updating educational synthesis pages from transcripts.
- [ ] Define the workflow: read transcript and template, identify teaching order and worked examples, write for a non-technical learner, distinguish source content from learner support, connect to on-chain agent payments only when grounded, then validate.
- [ ] Validate that the skill requires every approved synthesis section and does not invent claims absent from the transcript.

### Task 3: Apply Standard to Session 2

**Files:**
- Modify: `lessons/rust-school/session-2/02-synthesis.md`
- Create: `lessons/rust-school/session-2/02-synthesis-data-types-and-variables.md`

- [ ] Restructure the existing Session 2 synthesis without discarding its core source-based concepts: variables, `mut`, types, functions, control flow, and loops.
- [ ] Create the Data Types and Variables companion page from `lessons/rust-for-solana/Beginner's Guide to Rust Data Types and Variables 🦀 .rtf`, citing `https://www.youtube.com/watch?v=MJrBLTHJPCo&t=121s`.
- [ ] Explain the companion transcript demonstrations in order: unit type, integers, floats and `as`, booleans and `mut`, characters/text, tuples, arrays, and slices.

### Task 4: Verification and Publication

**Files:**
- Verify: all files from Tasks 1-3

- [ ] Search headings and required learner-support phrases across templates and output pages.
- [ ] Compare Data Types and Variables claims with its transcript; compare original Session 2 material with its cleaned transcript.
- [ ] Review the selected diff to ensure unrelated working-tree changes are excluded.
- [ ] Commit the template, skill, design/plan, and Session 2 synthesis files.
- [ ] Push `main` to `origin` so the pages appear on GitHub.
