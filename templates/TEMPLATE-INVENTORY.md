# Template Inventory — Updated Templates

> Location: `templates/Updated templates/`
> Last reviewed: 2026-05-22
> These are the current templates. Use these for all new session pages and content.

---

## Folder Structure

```
Updated templates/
├── mintlify/       ← lesson pages and Mintlify site templates
├── social/         ← social media content templates
└── dev/            ← pipeline tools, source tracking, AI prompts
```

---

## mintlify/

Lesson page templates. Each session on Mintlify gets four pages.

| File | Page | When the Student Uses It |
|---|---|---|
| `LESSON-SUMMARY-TEMPLATE up.txt` | `lesson.mdx` | Read before or after watching the recording |
| `exercise.txt` | `exercise.mdx` | Do during or right after the lesson |
| `homework-template.txt` | `homework.mdx` | Complete independently between sessions |
| `LEARNING-GUIDE-TEMPLATE.txt` | `learning-guide.mdx` | Fill in after lesson + exercise + homework |
| `lesson-landing.txt` | `index.mdx` | Session entry point and navigation |
| `HOW-TO-USE-TEMPLATES.md` | — | Critical instructions for populating every template correctly |
| `notes-template.txt` | `notes.mdx` | Lesson feedback log — not student-facing, used to improve lesson pages over time |

---

## social/

Content templates for social media. Used after each session to create posts and videos.

| File | Format | Use For |
|---|---|---|
| `lesson-recap-script.txt` | 60-sec video script | Rust School — you input what you learned, Claude generates the script from your input + transcript |
| `learning-recap-video.txt` | 60–90 sec reel/short | Rust School — personal polished recap of what you learned and built |
| `educational-social-post.txt` | Carousel or reel | All courses — teaching a concept to an audience |
| `instagram.txt` | Carousel / reel | General educational Instagram post |
| `youtube-script.txt` | YouTube video script | Full-length educational video from session content |
| `article.txt` | Blog / newsletter | Written article from session content |

---

## dev/

Pipeline and tooling templates. Not student-facing.

| File | Use For |
|---|---|
| `source-inventory-template.txt` | Master list of all sources for a course, full pipeline state tracking |
| `source-viewer.txt` | Individual source card — metadata, transcript status, generated content checklist |
| `PROMPT.txt` | AI generation prompt (Builder Buddy) — system + user prompt for generating lesson content |

---

## Template 1 — Lesson Page

**File:** `LESSON-SUMMARY-TEMPLATE up.txt`
**Produces:** `lesson.mdx`

### What it is
The main content page for a session. Teaches the concepts from the transcript in structured plain English with code examples, analogies, a step-by-step walkthrough, common mistakes, and Solana connections.

### Goal
Give the student everything they need to understand the session's concepts. The recording supplements this — this page stands on its own.

### Student outcome
After reading a fully populated lesson page the student can:
- Explain each concept in plain English without the lesson in front of them
- Read and write the key syntax confidently
- Understand why Rust enforces the rules it does
- Know exactly where this concept appears in a Solana program

### Tutor review

**What works:**
The sequence is correct — Overview → Why it matters → Core concept → Mental model → Key concepts → Syntax → Walkthrough → Mistakes → Solana. This is how a good tutor actually teaches. You build the picture before showing the code, then you show the code, then you trace through it, then you show what goes wrong. The Production Engineering Insight section is valuable because it tells students *why* Rust works this way, not just *what* the rule is. Mini Exercise and Solana Reflection at the end connect reading to doing.

**Gaps:**
- No prerequisites section. A student opening Session 5 without Session 4 knowledge will be lost mid-lesson. A single line — "This builds on: Session 4 concepts X and Y" — at the top would help.
- The Step-by-Step Walkthrough prompt is vague: "Explain what happens during execution." When populated, this section needs to trace through code with numbered steps, one line at a time. If the person filling it in writes a paragraph description instead of a line-by-line trace, students cannot follow what the code actually does.
- No "how to run this" note for beginners. A student who has never used Rust Playground or `cargo run` needs to be told where to put the code and how to execute it. Even one line covers this.

---

## Template 2 — Exercise Page

**File:** `exercise.txt`
**Produces:** `exercise.mdx`

### What it is
A short guided coding exercise tied directly to one concept from the lesson. Designed to be completed during or right after the lesson — not an independent project.

### Goal
Get the student writing code immediately after learning a concept. Steps are small and sequential. Success is defined explicitly so the student knows when they are done.

### Student outcome
The student has written working Rust code that uses the session's concept. They can confirm three specific things before moving on: they can explain it, they can write it, and they can connect it to Solana.

### Tutor review

**What works:**
"What success looks like" is the best section in this template. Showing the student the exact expected terminal output removes all ambiguity — they know if they are done or not. The 3-part outcome check is well designed: plain English understanding, can-you-write-it implementation, real-world connection. The instruction to read compiler errors rather than panic is correct and worth keeping.

**Gaps:**
- No "before you start" section. The exercise needs to tell the student: what setup is assumed, what concept from the lesson they are practising, and what file to open or create. Without this, a beginner spends the first 10 minutes just trying to figure out where to begin.
- No "if you get stuck" pointer. When a student hits a compiler error they don't understand, they need a direction — not the answer, just a pointer to the specific lesson section that covers what they are stuck on. One line fixes this.
- Steps are left entirely to the populator. The template gives good vs bad examples but doesn't enforce anything. Steps that are too large will lose beginners. The person filling this in needs to be strict: one action per step, never combine two concepts.

---

## Template 3 — Homework Page

**File:** `homework page - tempalte.rtf`
**Produces:** `homework.mdx`

### What it is
A full project breakdown assigned at the end of a session. Larger and more independent than the exercise. Completed alone between sessions, not during class.

### Goal
Consolidate the session's concepts by building something complete. The student applies everything from the lesson in one realistic mini-project without hand-holding at every step.

### Student outcome
The student has built a small working program that uses the session's key concepts together. They have worked through common mistakes independently, seen how the concepts connect to Solana, and reflected on what they built.

### Tutor review

**What works:**
The step-by-step breakdown with starter code, a "why this step matters" explanation, and expected result per step is the right structure for a beginner working alone. The starter code lowers the barrier to starting without giving away the solution. Common Mistakes and Debugging Hints are the most important sections — they replace the mentor in the room when the student is stuck at 11pm. The Solana connection frames the homework as real engineering practice. Completion Checklist and Reflection Questions close the loop properly.

**Gaps:**
- The template header says "Exercise / Homework Guide" — this conflicts with the separate exercise template and confuses the purpose. It should say "Homework Guide" only.
- "LLM fills" labels appear inside the template body as internal notes. These must be removed before the template is used to create a student-facing page. A student should never see those labels.
- Only three steps are scaffolded in the template. Most session homework needs four to six steps. The populator needs to know they should add more — the current layout implies three is the structure.
- The Completion Checklist is generic — the same five items could apply to any session. Lesson-specific items that only make sense if the student understood this particular session would be more useful.

---

## Template 4 — Learning Guide

**File:** `LEARNING-GUIDE-TEMPLATE.txt`
**Produces:** `learning-guide.mdx`

### What it is
A fill-in document the student completes after the lesson, exercise, and homework. Not notes, not a summary — a written record of their own understanding in their own words.

### Goal
Force active recall. The student cannot copy from the lesson page — they must explain concepts from memory. This is where real understanding is confirmed or exposed as incomplete.

### Student outcome
The student has put every key concept into their own words, identified what confused them, connected the session to Solana, and self-assessed their readiness to move to the next session.

### Tutor review

**What works:**
The framing is correct — "this is your record of understanding, not notes." The Active Recall Check with a score and a clear gate is the most important section and it works well. "Can I Teach This?" and "60-Second Recap" are the highest-quality recall tests in the set — explaining something out loud or in writing without notes is the real proof of understanding.

**Gaps:**
- The template has a formatting bug. The code block under "The Code I Wrote" is not properly closed. All sections after it lose their headers when the file is rendered. This needs to be fixed before the template is used again.
- "Concept 1" and "Concept 2" are generic placeholders. When the page is populated, these must be replaced with the actual concept names from that session. The template should include a clear instruction to do this — otherwise a student sees "Concept 1" and does not know what they are being asked to explain.
- The old learning guide had contextual hints per section (a short prompt telling the student what kind of answer was expected). The updated version removed them. For a beginner, this means staring at a blank section with no idea what a good answer looks like. Brief prompts — not answers, just direction — should come back.
- The Active Recall Check has 5 generic items identical across all sessions. These should be session-specific. A student completing the Session 5 guide should be checking things like "I can define a struct and create an instance" and "I understand why the whole instance must be `mut`" — not generic items that could apply to any session.

---

---

## Template 5 — Exercise Page (Canonical — Playground)

**File:** `templates/EXERCISE-TEMPLATE.md`
**Produces:** `lessons/[course]/[lesson]/06-exercise.md`
**Replaces:** `Updated templates/mintlify/exercise.txt` (Mintlify era — do not use)

### What it is
A step-by-step coding exercise tied to one concept from the lesson. Uses the Rust Playground (play.rust-lang.org) for all concept exercises. Switches to Terminal only when the exercise needs multiple files (modules, crates, project structure).

### Goal
Get the student writing real code immediately after learning a concept. Steps are small and sequential. Every step explains what the code does AND why that step exists. Success is defined with exact expected output so the student knows when they are done.

### Student outcome
The student has written working Rust code, seen a real error on purpose, understood how to read it, and connected the concept to Solana.

### Design rules (confirmed from Lesson 1 Q&A)
- Every step has "What this means" + "Why this step exists" — never syntax alone
- `println!` is always broken down into a table (syntax vs custom text) on first use
- Concepts are introduced only after showing the problem they solve — never before
- Variable state changes are shown as a timeline table, not prose
- The full program is shown at every step — never a snippet the student has to slot in
- Uses "top to bottom", "starting value", "this is just a label" framing throughout

---

## Status

Last updated: 2026-05-30. Exercise template rebuilt from scratch based on real student Q&A.

**Changes made:**
- `LESSON-SUMMARY-TEMPLATE up.txt` — added Builds On field, fixed unclosed code block in Syntax Breakdown, expanded Step-by-Step Walkthrough with line-by-line format instruction and "how to run" note, added explicit instruction to replace concept name placeholders
- `exercise.txt` — added Before You Start section, added "if you get stuck" pointer, cleaned up populator instructions
- `homework-template.txt` — new .txt version replacing the RTF; renamed to Homework Guide, removed "LLM fills" labels, added What You Already Know section, scaffolded 4 steps with note to add more, made Completion Checklist session-specific by instruction
- `LEARNING-GUIDE-TEMPLATE.txt` — fixed unclosed code block, added explicit instruction to replace concept placeholders, added hint lines to every section, made Active Recall checklist session-specific by instruction
- `HOW-TO-USE-TEMPLATES.md` — new population guide covering critical instructions for each template, common mistakes when generating pages, and a pre-publish quality checklist
