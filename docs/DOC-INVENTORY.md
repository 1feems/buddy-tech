# Doc Inventory

This is a plain-English inventory of key project docs, guides, templates, specs, and plans.

Use this when you are not sure what a file is for or whether you need to read it.

| File | What It Is | When To Use It | Why It Exists |
|---|---|---|---|
| `HANDOFF.md` | Current project resume doc | Start of a session or when picking work back up | Prevents losing decisions, active tasks, and exact next steps |
| `CLAUDE.md` | Shared agent instruction file | Start of a session | Gives agents the project rules before they touch files |
| `.vibebuddy/HANDOFF-TEMPLATE.md` | Template for future handoff docs | When updating or creating handoff structure | Keeps handoffs consistent and PM-friendly |
| `.vibebuddy/SCOPING-LEARNINGS.md` | Scoping log and workflow learning doc | When estimating work or recording actual task times | Helps Scoping Buddy learn task types and better estimates |
| `docs/AGENT-COORDINATION.md` | Full agent coordination blueprint — what each agent does, Supabase status flow, reuse guide for other projects | When building, debugging, or explaining the pipeline | The portable reference for the three-agent pattern |
| `docs/SUPABASE.md` | Database reference — tables, columns, pipeline status values, how agents use it | When working with Supabase or building agent coordination | Single reference for the DB schema and status flow |
| `pipeline/AGENT-HANDOFF.md` | Agent handoff protocol — how Lesson Dev, Asset Dev, and Apply Agent coordinate via Supabase | When building or debugging agent coordination | Defines triggers, handoff points, and status flow between agents |
| `pipeline/ASSET-DEV.md` | Asset Dev workflow — how to turn lesson pages into YouTube scripts, Instagram posts, and articles | When generating content from a completed lesson | Defines trigger, source priority, file naming, and writing standard for the content track |
| `templates/APPLY-TEMPLATE.md` | Template for Apply track output — maps AI learnings to project recommendations | When building an Apply Note from an AI-track lesson | Captures what to apply, what file it affects, and the decision (now / later / skip) |
| `docs/applied/` | Folder for all Apply Notes — one per AI transcript | When reviewing what AI learnings have been captured and actioned | Bridges study content and project decisions |
| `templates/EDUCATION-TEMPLATE-GUIDE.md` | Master guide for education templates | Before creating or changing lesson/study/exercise/homework templates | Explains reuse, optimize, or create rules so we do not start from scratch |
| `templates/OVERVIEW-TEMPLATE.md` | Canonical overview page template | When creating a session/lesson overview page | Defines the structure: recording link, terms list, key questions, pages nav |
| `pipeline/SYNTHESIS-TEMPLATE.md` | Canonical synthesis page template (13-section) | When creating a synthesis page from a transcript | Covers: overview, why it matters, key terms, summary, examples, Q&A, Solana connection |
| `templates/STUDY-GUIDE-TEMPLATE.md` | Canonical study guide template (15-section) | When generating a study guide after a lesson | Defines the approved study format: recap, terms, big idea, practice, Solana relevance, etc. |
| `templates/LESSON-SUMMARY-TEMPLATE.md` | General lesson template (Rust School) | When creating a lesson page for Rust School sessions | General Rust concept explanation with Solana connection at end |
| `templates/PRACTITIONER-LESSON-TEMPLATE.md` | Practitioner lesson template | When creating a lesson page for rust-for-solana or ai-subject | Concept taught in real professional context — Solana woven throughout, real use cases and examples, works for both courses |
| `templates/EXERCISE-TEMPLATE.md` | Hands-on coding exercise template | When creating an exercise page for any lesson | Step-by-step beginner format modelled on Rust Practice.md — starter code, explicit steps, expected output, common mistakes |
| `templates/PROMPT.md` | Generation prompt/template support doc | When building or adjusting AI generation prompts | Keeps source-to-lesson generation consistent |
| `templates/TEMPLATE-INVENTORY.md` | Older template inventory and review notes | When auditing existing templates | Records what templates existed and what issues were found |
| `templates/Updated templates/content template/HOW-TO-USE-TEMPLATES.md` | Older guide for using the updated content templates | When working with files inside `templates/Updated templates/` | Explains how those older template files were intended to be populated |
| `docs/superpowers/specs/2026-06-03-product-requirements.md` | Full PRD — what the product is, what's built, what's next, multi-agent vision, apply track | When orienting to the project or making architectural decisions | Single source of truth for product scope and build order |
| `docs/superpowers/specs/2026-05-28-study-guide-template-design.md` | Earlier study guide design spec | When checking the original study-guide decision trail | Captures why the learning guide became a fuller study guide |
| `docs/superpowers/specs/2026-05-29-education-template-system-design.md` | Approved education template system spec | When checking the design decision for the master template system | Records that one guide governs education templates and that generated drafts are reused |
| `docs/superpowers/plans/2026-05-29-education-template-system-implementation.md` | Implementation plan for the education template system | When applying the approved template work | Lists the exact build tasks and target files |

## Quick Rule

If you are choosing or changing an education template, start with:

1. `templates/EDUCATION-TEMPLATE-GUIDE.md`
2. `templates/OVERVIEW-TEMPLATE.md` if the page is an overview
3. `pipeline/SYNTHESIS-TEMPLATE.md` if the page is a synthesis
4. `templates/STUDY-GUIDE-TEMPLATE.md` if the page is a study guide
5. The relevant spec or plan only if you need the decision history

If you are resuming project work, start with:

1. `HANDOFF.md`
2. `.vibebuddy/SCOPING-LEARNINGS.md` only if estimating or tracking task time
