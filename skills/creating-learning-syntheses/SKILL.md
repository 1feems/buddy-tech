---
name: creating-learning-syntheses
description: Use when creating or revising a transcript-based learning synthesis page for Rust School or Learning Rust for Solana — including new session syntheses, companion topic pages, or updates to bring existing pages up to the current standard.
---

# Creating Learning Syntheses

## Overview

Turns a raw video transcript into a beginner-friendly study page that works as a substitute for watching the recording. Every synthesis follows the 11-section structure defined in `pipeline/SYNTHESIS-TEMPLATE.md` and the plain-English writing standard below.

## Steps

1. **Read sources** — load the transcript and `pipeline/SYNTHESIS-TEMPLATE.md`
2. **Capture metadata** — recording title, date, course, session number, source URL
3. **Map teaching order** — note the sequence the instructor used; do not reorder it
4. **Write all 11 sections** — follow the template structure exactly (section list is in the template)
5. **Apply writing standard** — see below
6. **Add Solana/payment connection** — only when the concept genuinely supports it (see below)
7. **Validate** — run the checklist before saving

## Writing Standard

- Write as if the reader is intelligent but has zero technical background
- Define every new term the first time it appears — never assume prior knowledge
- Keep sentences short and headings scannable
- For each central instructor code example, explain: what was typed, what each line does, what happened when it ran or failed, and why the instructor showed it
- Do not state that content was taught if it is not in the transcript
- If transcript code is incomplete or mistranscribed, provide clean reconstructed code and label it **"Reconstructed from the demonstration"**
- Distinguish **Questions from the recording** (real student questions) from **Common Confusions** (added support not from the recording)

## On-Chain Payment Connection

Add a concrete Solana/payment connection in the Connections section only when the topic genuinely applies:

| Topic | Connection |
|---|---|
| Integer types | `u64` for lamport amounts |
| Booleans | `bool` for paid/verified status |
| Structs | payment receipt or agent account state |
| `Result` | rejected or failed payment handling |
| Ownership/borrowing | reading or updating account state |

If the connection is indirect, say so. Do not force one where it does not fit.

## Validation Checklist

- [ ] All 11 sections present and in the correct order
- [ ] Every technical claim traces back to the transcript
- [ ] No jargon used before it is defined
- [ ] Each instructor code example explained line by line
- [ ] Common Confusions labels distinguish transcript questions from added support
- [ ] Solana/payment connection only where justified
- [ ] Reading level: plain English, 10th grade
- [ ] Source section includes recording URL and transcript file path
