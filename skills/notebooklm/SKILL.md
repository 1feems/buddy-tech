---
name: notebooklm
description: Query Google NotebookLM notebooks to get source-grounded answers from uploaded documents. Use as optional knowledge base for course source material.
source: https://github.com/PleasePrompto/notebooklm-skill
best-tool: Claude (local only)
token-cost: low
project-use: Optional — upload rust.rtf and Building Bitcoin in Rust.pdf to NotebookLM as a queryable knowledge base for lesson generation
status: planned
---

# NotebookLM Skill

## Important Limitation
This skill works ONLY with local Claude Code installations — not in the web UI. Required because it uses browser automation via Patchright.

## When to Use
When you want to query uploaded course documents (PDFs, transcripts) and get source-grounded, citation-backed answers without reading the raw files manually.

## Setup Requirements
- Google account with NotebookLM access (notebooklm.google.com)
- Chrome browser installed
- Python + Patchright: `pip install patchright`
- One-time Google login (session persists after)

## What to Upload to NotebookLM
For this project, upload:
- `rust.rtf` — 16-lesson Rust video transcript (Phase 1 primary source)
- `rust/Building bitcoin in Rust.pdf` — Phase 1 supplement
- Solana docs pages (Phase 2 — add when starting Lesson 9)
- Anchor docs pages (Phase 2)

## Core Capabilities
- Ask questions about uploaded documents → get answers with citations
- Supports PDFs, Google Docs, websites, GitHub repos, YouTube videos
- Automatically selects the right notebook for each question
- Citation tracking so you know exactly where answers come from

## Workflow
1. Upload source materials to NotebookLM notebook
2. Ask Claude: "Query my NotebookLM about [topic]"
3. Skill opens NotebookLM via browser automation
4. Returns answer with source citations
5. Feed cited answer to Claude for lesson generation

## Library Management
Save notebook links locally with metadata:
```
notebooks/
├── phase1-rust.md       # link + contents summary
└── phase2-solana.md     # link + contents summary
```

## Project Status
Planned — set up after PDF skill is working and source materials are confirmed extracted. Optional enhancement, not required for core lesson generation.
