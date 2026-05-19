# Architecture & Pipeline Build Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate Buddy Tech from Notion-based lessons to a GitHub repo + Mintlify study site with a course-agnostic pipeline that outputs lessons, YouTube scripts, Instagram posts, and articles from a single transcript.

**Architecture:** `docs/` folder is the Mintlify source — every course and lesson lives there as MDX files. `pipeline/` handles transcript pulling and content generation. `content/` holds non-lesson outputs (scripts, articles). `templates/` defines the structure for every output type.

**Tech Stack:** Node.js (pipeline scripts), MDX (lesson content), Mintlify (study site), Supabase (source tracking), yt-dlp (YouTube transcripts)

**Spec:** `docs/superpowers/specs/2026-05-19-architecture-pipeline-redesign.md`

---

## Phase 1 — Folder Structure

**Files:**
- Create: `docs/learn-rust/index.mdx`
- Create: `docs/learn-rust/rust-school/` (folder)
- Create: `docs/learn-rust/rust-solana/` (folder)
- Create: `docs/ai/index.mdx`
- Create: `docs/ai/ai-tooling/` (folder)
- Create: `docs/sources/` (folder)
- Create: `content/scripts/youtube/` (folder)
- Create: `content/scripts/instagram/` (folder)
- Create: `content/articles/` (folder)
- Create: `pipeline/transcripts/rust-solana/` (folder)
- Create: `pipeline/transcripts/ai-tooling/` (folder)

- [ ] **Create docs/ course hierarchy**

```bash
mkdir -p "docs/learn-rust/rust-school"
mkdir -p "docs/learn-rust/rust-solana"
mkdir -p "docs/ai/ai-tooling"
mkdir -p "docs/sources"
```

- [ ] **Create content/ output folders**

```bash
mkdir -p "content/scripts/youtube"
mkdir -p "content/scripts/instagram"
mkdir -p "content/articles"
```

- [ ] **Create pipeline transcript folders for new courses**

```bash
mkdir -p "pipeline/transcripts/rust-solana"
mkdir -p "pipeline/transcripts/ai-tooling"
```

- [ ] **Verify structure**

```bash
find docs content pipeline/transcripts -type d | sort
```

Expected output includes:
```
docs/ai
docs/ai/ai-tooling
docs/learn-rust
docs/learn-rust/rust-school
docs/learn-rust/rust-solana
docs/sources
content/articles
content/scripts
content/scripts/instagram
content/scripts/youtube
pipeline/transcripts/ai-tooling
pipeline/transcripts/rust-school
pipeline/transcripts/rust-solana
```

- [ ] **Commit**

```bash
git add docs/ content/ pipeline/transcripts/
git commit -m "feat: create docs/ content/ and transcript folder structure"
```

---

## Phase 2 — Update Existing Templates

**Files:**
- Modify: `templates/LESSON-TEMPLATE.md` → rename + clean up
- Modify: `templates/LESSON-PLAN-TEMPLATE.md` → rebuild as proper MDX template

### Task 2a — Lesson Synthesis Template

The existing `LESSON-TEMPLATE.md` is solid. Convert it to MDX with frontmatter and rename.

- [ ] **Write `templates/lesson-synthesis.mdx`**

```mdx
---
title: "[Session/Lesson Title] — Lesson"
description: "Key concepts from [session/lesson name], written in plain English."
---

# [Session/Lesson Title]

> **Before you start:** Watch or review the recording first. This page is your notes from it — not a replacement for watching.

---

## [Concept 1 Name]

**What it is:**
[Plain English. No jargon. Max 100 words. Write it so someone who has never coded can understand it.]

**Think of it like:**
[One everyday analogy. Money, cooking, building, sports — something familiar.]

**In Rust it looks like:**
```rust
// Minimal working example
// Comments explain each line in plain English
```

**Why this matters for Solana:**
[One concrete sentence — where this exact concept shows up in a Solana program or payment flow.]

---

## [Concept 2 Name]

**What it is:**
[Plain English. Max 100 words.]

**Think of it like:**
[One everyday analogy.]

**In Rust it looks like:**
```rust
// Minimal working example
```

**Why this matters for Solana:**
[One concrete Solana example.]

---

## How These Connect

[One short paragraph. Why do these two concepts appear together?
What do you understand with both that you couldn't see with just one?
Max 75 words.]

---

## Summary

> [One sentence takeaway. What is the single most important thing from this session?]
```

- [ ] **Archive the old template**

```bash
mv "templates/LESSON-TEMPLATE.md" "_archive/LESSON-TEMPLATE-old.md"
```

- [ ] **Commit**

```bash
git add templates/lesson-synthesis.mdx _archive/LESSON-TEMPLATE-old.md
git commit -m "feat: add lesson-synthesis.mdx template, archive old version"
```

### Task 2b — Session Landing Template

The existing `LESSON-PLAN-TEMPLATE.md` is a plain text file without MDX structure. Rebuild it.

- [ ] **Write `templates/lesson-landing.mdx`**

```mdx
---
title: "Session [N] — [Topic]"
description: "[One sentence: what this session teaches]"
---

# Session [N] — [Topic]

**Recording:** [Link to Loom / Google Drive / YouTube]

---

## What this session covers

[2–3 sentences. Plain English. What will you learn and why does it matter?]

## Topics

- [Topic 1]
- [Topic 2]
- [Topic 3]

## Goal

[One sentence. What can you do when this session is done?]

---

## Pages

- [Lesson notes →](./lesson) — key concepts explained in plain English
- [Exercises →](./exercise) — practice tasks and outcome checks
```

- [ ] **Archive old template**

```bash
mv "templates/LESSON-PLAN-TEMPLATE.md" "_archive/LESSON-PLAN-TEMPLATE-old.md"
```

- [ ] **Commit**

```bash
git add templates/lesson-landing.mdx _archive/LESSON-PLAN-TEMPLATE-old.md
git commit -m "feat: add lesson-landing.mdx template, archive old version"
```

---

## Phase 3 — New Templates (5)

### Task 3a — Exercise Template

- [ ] **Write `templates/exercise.mdx`**

```mdx
---
title: "Session [N] — Exercises"
description: "Practice tasks for Session [N]."
---

# Session [N] — Exercises

## What you're building

[One sentence. Concrete — not "practice ownership" but "write a program that passes a value between two functions without crashing."]

---

## Steps

Follow these one at a time. Don't skip ahead.

1. Open your code editor and create a new file called `main.rs`.
2. [Step in plain English. Exact instruction.]
3. [Next step.]
4. Run your code with `cargo run`. You should see: `[exact expected output]`.
5. If you see an error, read it carefully — Rust errors tell you exactly what went wrong.

---

## What success looks like

[Exact output or behavior when the exercise works. "Your terminal prints X" or "The compiler accepts the code without errors."]

---

## Outcome Check

You're ready to move on when you can answer all three:

- [ ] [Question 1 — something you can explain in plain English]
- [ ] [Question 2 — something you can write in Rust]
- [ ] [Question 3 — something you can connect to Solana or real work]

If you can't check all three — go back to the lesson page and reread the concept that's unclear.
```

- [ ] **Commit**

```bash
git add templates/exercise.mdx
git commit -m "feat: add exercise.mdx template"
```

### Task 3b — Source Viewer Template

- [ ] **Write `templates/source-viewer.mdx`**

```mdx
---
title: "[Source Title]"
description: "[One line: what this source covers]"
---

# [Source Title]

| | |
|---|---|
| **Type** | YouTube Video / Google Drive / X Post / Article / PDF |
| **Course** | rust-solana / rust-school / ai-tooling |
| **Added** | YYYY-MM-DD |
| **Transcript** | ✅ Pulled / ⬜ Not pulled / N/A |
| **Link** | [URL] |

---

## What this is

[1–2 sentences. What is this source and who made it? Plain English.]

## What it covers

[2–3 bullet points. Key topics or ideas from this source.]

- [Topic or idea]
- [Topic or idea]
- [Topic or idea]

## Generated content

[List what has been produced from this source so far.]

- [ ] Lesson synthesis
- [ ] Exercise
- [ ] YouTube script
- [ ] Instagram
- [ ] Article
```

- [ ] **Commit**

```bash
git add templates/source-viewer.mdx
git commit -m "feat: add source-viewer.mdx template"
```

### Task 3c — YouTube Script Template

- [ ] **Write `templates/youtube-script.md`**

```markdown
# [Video Title] — YouTube Script

**Topic:** [One line]
**Target length:** [X minutes]
**Source:** [transcript file or source name]
**Reading level:** 10th grade. Short sentences. Spoken English — not written English.

---

## Hook (0:00–0:15)

[First line that stops someone from scrolling. Bold claim, surprising fact, or direct question. Max 2 sentences. Read it aloud — it should sound natural.]

---

## Setup (0:15–0:45)

"Here's what we're covering today:"

- [Point 1]
- [Point 2]
- [Point 3 if needed]

---

## [Section 1 — short title] (~X min)

[Spoken sentences. Max 15 words per sentence. Write how you talk, not how you write.
Use "you" not "one". Use contractions. No bullet points in the script — full sentences only.]

---

## [Section 2 — short title] (~X min)

[Continue. Each section is one idea.]

---

## [Section 3 — short title] (~X min)

[Continue.]

---

## Wrap + CTA (last 30 seconds)

"The big thing to remember here is [one sentence takeaway]."

"If this helped — [subscribe / follow / link in bio]. Next up: [next video topic]."
```

- [ ] **Commit**

```bash
git add templates/youtube-script.md
git commit -m "feat: add youtube-script.md template"
```

### Task 3d — Instagram Template

- [ ] **Write `templates/instagram.md`**

```markdown
# [Topic] — Instagram Post

**Format:** Carousel / Reel script / Single image
**Source:** [transcript or source name]
**One idea per post. 10th grade. Short. Punchy.**

---

## Hook (slide 1 / reel opening)

[One line. Stops the scroll. Bold claim or question. Max 8 words.]

Example: "Most people learn Rust wrong. Here's why."

---

## Slides / Content

**Slide 1:** [Hook — same line as above]

**Slide 2:** [First point. Max 10 words. One idea.]

**Slide 3:** [Second point. Max 10 words.]

**Slide 4:** [Third point. Max 10 words.]

**Slide 5:** [Takeaway or punchline. Max 10 words.]

**Slide 6 (CTA):** [Follow for more / Link in bio / Save this]

---

## Caption

[2–4 sentences. Conversational. Expand on the hook. Write like you're texting a friend who is smart but not technical. End with a question to drive comments.]

---

## Hashtags

[10–15. Mix of broad (#rust #programming) and specific (#solana #web3dev #rustlang).]
```

- [ ] **Commit**

```bash
git add templates/instagram.md
git commit -m "feat: add instagram.md template"
```

### Task 3e — Article Template

- [ ] **Write `templates/article.md`**

```markdown
# [Article Title]

**Topic:** [One line]
**Source:** [transcript or source name]
**Target:** Blog / Newsletter / Medium
**Reading level:** 10th grade. Short paragraphs. One idea per paragraph.

---

## Headline

[Punchy. Clear. 10 words or less. A person should know exactly what they're getting.]

## Subheadline (optional)

[One sentence expanding the headline. Adds context or stakes.]

---

## Intro

[2–3 sentences. Why does this matter? Who is this for? What will they take away?
Do not start with "In this article..." — start with the problem or the claim.]

---

## [Section 1 — clear title]

[150–200 words. One idea. Short paragraphs — 2–3 sentences max.
Plain English throughout. If you use a technical term, define it immediately after.]

---

## [Section 2 — clear title]

[150–200 words. One idea.]

---

## [Section 3 — clear title]

[150–200 words. One idea. Optional — only include if needed.]

---

## Takeaway

[2–3 sentences. What should the reader do or think differently now?
Concrete, not vague. "Next time you see X, remember Y."]
```

- [ ] **Commit**

```bash
git add templates/article.md
git commit -m "feat: add article.md template"
```

---

## Phase 4 — Rust School Docs (from existing content)

Populate `docs/learn-rust/rust-school/` by converting the existing `lessons/rust-school/` markdown files. Session 1 gets all 3 pages. Sessions 2–4 get landing + exercise stub (lesson.mdx stays empty until transcript).

**Files:**
- Create: `docs/learn-rust/rust-school/session-1/index.mdx`
- Create: `docs/learn-rust/rust-school/session-1/lesson.mdx`
- Create: `docs/learn-rust/rust-school/session-1/exercise.mdx`
- Create: `docs/learn-rust/rust-school/session-2/index.mdx`
- Create: `docs/learn-rust/rust-school/session-2/exercise.mdx`
- Create: `docs/learn-rust/rust-school/session-3/index.mdx`
- Create: `docs/learn-rust/rust-school/session-3/exercise.mdx`
- Create: `docs/learn-rust/rust-school/session-4/index.mdx`
- Create: `docs/learn-rust/rust-school/session-4/exercise.mdx`

- [ ] **Create session folders**

```bash
mkdir -p docs/learn-rust/rust-school/session-{1,2,3,4}
```

- [ ] **Write `docs/learn-rust/rust-school/session-1/index.mdx`**

```mdx
---
title: "Session 1 — Introduction to Rust"
description: "Why Rust exists, where it's used, and what this program will teach you."
---

# Session 1 — Introduction to Rust

**Recording:** https://www.loom.com/share/folder/69cc455474cf45c891d4d43dd25a0143

---

## What this session covers

This session is your starting point. You'll find out why Rust was built, where it's used in the real world, and what you'll be able to do by the end of this course. No code yet — just the big picture.

## Topics

- Why Rust exists (and why it's hard at first)
- Where Rust is used — browsers, operating systems, Solana
- What to expect from this course

## Goal

Understand why you're learning Rust and what the course will take you through.

---

## Pages

- [Lesson notes →](./lesson)
- [Exercises →](./exercise)
```

- [ ] **Write `docs/learn-rust/rust-school/session-1/lesson.mdx`**

Adapt content from `lessons/rust-school/session-1-intro.md`:

```mdx
---
title: "Session 1 — Lesson Notes"
description: "Why Rust exists, where it's used, and what this program is about."
---

# Session 1 — Introduction to Rust

> Notes from the Loom recording. Watch the recording first, then use this as your reference.

---

## Why Rust?

Most programming languages let you write code fast — but they also let you make mistakes that are hard to find. Things like using memory you're not supposed to, or two parts of your program fighting over the same data at the same time.

**Think of it like:** a kitchen where anyone can use any knife at any time, even if someone else is already using it. Eventually someone gets hurt.

Rust is different. It checks for those mistakes **before your program even runs**. The compiler — the tool that turns your code into something a computer can run — will refuse to build your program if it finds a dangerous mistake.

This feels annoying at first. Later, it saves you from bugs that would crash real software.

**Where Rust is used:**
- Operating systems — the software that runs your computer
- Web browsers — Firefox's core is written in Rust
- Solana — smart contracts on Solana are written in Rust
- Anywhere speed and safety both matter

---

## What You'll Learn in This Course

- A clear path — no guessing what to study next
- Understanding over copying — you'll know *why* the code works, not just what to type
- Real-world Rust code used as examples
- Support when you get stuck — you're not doing this alone

---

## The Big Picture

This course exists so you can eventually write Solana programs in Rust.

Solana smart contracts are programs that run on a blockchain. They handle money, tokens, and transactions. Rust is the language those programs are written in. That's the destination. Sessions 1–4 are how you get there.

---

## Summary

> Rust catches dangerous mistakes before your code runs. That's why Solana uses it — and why it's worth the learning curve.
```

- [ ] **Write `docs/learn-rust/rust-school/session-1/exercise.mdx`**

```mdx
---
title: "Session 1 — Exercises"
description: "Reflection questions for Session 1."
---

# Session 1 — Exercises

No coding yet. This session is about building your mental model before writing any Rust.

---

## What you're doing

Answering three questions in your own words. Write them down — even a sentence or two each is enough.

---

## Questions

1. In your own words: what problem does Rust solve that other programming languages don't?
2. Name one place Rust is used in the real world and explain why Rust makes sense there.
3. What is the connection between Rust and Solana? Why does Solana use Rust specifically?

---

## Outcome Check

- [ ] I can explain why Rust exists without using the word "memory"
- [ ] I can name at least one real place Rust is used and say why it fits
- [ ] I can explain the connection between Rust and Solana in one sentence
```

- [ ] **Write Session 2 landing (`docs/learn-rust/rust-school/session-2/index.mdx`)**

```mdx
---
title: "Session 2 — Rust Basics"
description: "Variables, loops, functions, and data types — the building blocks of every Rust program."
---

# Session 2 — Rust Basics

**Recording:** https://drive.google.com/file/d/1jWbTlXqF8Z_VzeLJGISgqRaxj_aFt4dx/view?usp=sharing

---

## What this session covers

The core building blocks. Every Rust program uses these — variables to store data, loops to repeat actions, functions to organize code, and data types to tell Rust exactly what kind of value you're working with.

## Topics

- Variables and `mut`
- Loops (`loop`, `while`, `for`)
- Functions
- Data types (`i32`, `u64`, `bool`, `String`, `&str`)

## Goal

Write and run basic Rust programs using variables, loops, and functions.

---

## Pages

- [Lesson notes →](./lesson) *(available once transcript is added)*
- [Exercises →](./exercise)
```

- [ ] **Write Session 2 exercise (`docs/learn-rust/rust-school/session-2/exercise.mdx`)**

```mdx
---
title: "Session 2 — Exercises"
description: "Practice with variables, loops, functions, and data types."
---

# Session 2 — Exercises

> Watch the recording first, then come back here.

## What you're building

A small Rust program that uses variables, a loop, and a function together.

---

## Steps

1. Create a new file called `main.rs` (or open your Rust playground).
2. Declare a variable called `balance` with the value `1000` — make it immutable first.
3. Try to change `balance` to `1500`. Read the error the compiler gives you.
4. Add `mut` to make it mutable. Change the value to `1500`. Run the program.
5. Write a function called `print_balance` that takes a `u64` and prints it.
6. Call that function inside a `for` loop that runs 3 times, printing the balance each time.

## What success looks like

Your terminal prints the balance 3 times:
```
Balance: 1500
Balance: 1500
Balance: 1500
```

---

## Outcome Check

- [ ] I understand why Rust variables are immutable by default
- [ ] I can write a function that takes a typed input
- [ ] I know the difference between `i32` and `u64` and when to use each
```

- [ ] **Write Session 3 landing and exercise** (ownership session has good existing homework)

Create `docs/learn-rust/rust-school/session-3/index.mdx`:
```mdx
---
title: "Session 3 — Ownership, Borrowing & Memory"
description: "How Rust manages memory safely — and why this matters for Solana."
---

# Session 3 — Ownership, Borrowing & Memory

**Recording:** https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing

---

## What this session covers

This is the session most people find hardest — and most important. Ownership is Rust's core idea. Once it clicks, everything else makes sense.

## Topics

- Ownership — every value has one owner
- Borrowing — lending data with `&` and `&mut`
- Lifetimes — how long a reference is valid
- Stack vs Heap — where data lives in memory

## Goal

Understand ownership well enough to read and fix ownership errors from the Rust compiler.

---

## Pages

- [Lesson notes →](./lesson) *(available once transcript is added)*
- [Exercises →](./exercise)
```

Create `docs/learn-rust/rust-school/session-3/exercise.mdx`:
```mdx
---
title: "Session 3 — Exercises"
description: "Ownership and borrowing practice — the most important exercises in the course."
---

# Session 3 — Exercises

> These exercises mirror what you'll actually do in Solana programs. Take your time.

## What you're building

A Safe Data Transfer program — a small Rust program that passes data between functions using ownership and borrowing.

---

## Steps

1. Create `main.rs`. Declare a `String` called `report` with any text value.
2. Write a function `append_signature` that takes `&mut String` and adds `" — signed"` to the end using `.push_str()`.
3. Call that function and print `report` after. It should print with `" — signed"` at the end.
4. Now try: create two `&mut` references to `report` at the same time. Read the error carefully.
5. Write a second function that takes ownership of a `String` (not a reference). Call it. Then try to use the original variable — read the error.

## What success looks like

- Step 3: terminal prints your string + `" — signed"`
- Step 4: compiler error about multiple mutable borrows — that's correct, you're meant to see it
- Step 5: compiler error about moved value — also correct

## Challenge (optional)

Try returning a `&str` that points to a local variable inside a function. Read what the compiler says.

---

## Outcome Check

- [ ] I can explain ownership in one sentence without using any Rust keywords
- [ ] I know the difference between `&String` and `&mut String` and when to use each
- [ ] I can explain why Rust prevents two `&mut` references at the same time
```

- [ ] **Write Session 4 landing and exercise**

Create `docs/learn-rust/rust-school/session-4/index.mdx`:
```mdx
---
title: "Session 4 — Collections, Enums & Error Handling"
description: "Vec, HashMap, enums, Option, and Result — the tools for real Rust programs."
---

# Session 4 — Collections, Enums & Error Handling

**Recording:** https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing

---

## What this session covers

The data structures and error handling patterns you'll use in every real Rust program — and in every Solana program.

## Topics

- `String` vs `&str` — which to use when
- `Vec<T>` — growable lists
- `HashMap` — key-value lookup
- Enums — types that can be one of several things
- `Option` — values that might not exist
- `Result` — operations that can fail

## Goal

Use collections and handle errors without panicking.

---

## Pages

- [Lesson notes →](./lesson) *(available once transcript is added)*
- [Exercises →](./exercise)
```

Create `docs/learn-rust/rust-school/session-4/exercise.mdx`:
```mdx
---
title: "Session 4 — Exercises"
description: "Practice with collections and error handling."
---

# Session 4 — Exercises

> Every Solana program uses these patterns. This session's exercises are directly applicable.

## What you're building

A small wallet tracker — a program that stores balances by name and handles missing values safely.

---

## Steps

1. Create a `HashMap<String, u64>` called `wallet`.
2. Insert three entries: Alice with 1000, Bob with 500, Carol with 250.
3. Look up Alice's balance using `.get()`. Print it using a `match` statement — handle both `Some` and `None`.
4. Look up a name that doesn't exist (e.g. "Dave"). Your `match` should print "No balance found" for `None`.
5. Write an enum called `TransactionStatus` with three variants: `Pending`, `Confirmed`, `Failed`.
6. Create a variable with `TransactionStatus::Confirmed` and print a message using `match`.

## What success looks like

```
Alice: 1000
Dave: No balance found
Transaction is confirmed.
```

---

## Outcome Check

- [ ] I can explain the difference between `Option` and `Result` in plain English
- [ ] I know when to use a `Vec` vs a `HashMap`
- [ ] I understand why Solana instructions are often modeled as enums
```

- [ ] **Commit all session docs**

```bash
git add docs/learn-rust/rust-school/
git commit -m "feat: add Rust School session 1–4 docs (landing + exercise pages)"
```

---

## Phase 5 — Landing Pages

**Files:**
- Create: `docs/learn-rust/index.mdx`
- Create: `docs/learn-rust/rust-school/index.mdx`
- Create: `docs/learn-rust/rust-solana/index.mdx`
- Create: `docs/ai/index.mdx`
- Create: `docs/ai/ai-tooling/index.mdx`

- [ ] **Write `docs/learn-rust/index.mdx`**

```mdx
---
title: "Learn Rust"
description: "Two paths to learning Rust — a community class and a self-paced YouTube course."
---

# Learn Rust

Rust is the programming language used to build Solana programs. This section has two paths — pick the one that fits how you learn best, or do both.

---

## Two Paths

### 🏫 Rust School

A 4-session community class with an instructor, recordings, and homework. Good if you want structure and someone to follow along with.

→ [Go to Rust School](./rust-school)

**Sessions:** 4  
**Format:** Class recordings (Loom + Google Drive)  
**Covers:** Intro → Basics → Ownership → Collections + Error Handling

---

### 🦀 Learning Rust for Solana

A 17-lesson self-paced course built around YouTube videos. Good if you want to go at your own speed and connect everything directly to Solana from the start.

→ [Go to Learning Rust for Solana](./rust-solana)

**Lessons:** 17  
**Format:** YouTube videos  
**North star:** Build Solana payment agents in Rust

---

## What Both Paths Have in Common

- Plain English explanations — no jargon without a definition
- Solana connection in every lesson — every concept maps to something real
- Exercises with outcome checks — you know when you're done
```

- [ ] **Write `docs/learn-rust/rust-school/index.mdx`**

```mdx
---
title: "Rust School"
description: "A 4-session community Rust class with recordings, homework, and challenges."
---

# Rust School

A structured Rust course taught in 4 sessions. Each session has a recording you can watch at your own pace, lesson notes, and exercises to practice with.

---

## Sessions

| Session | Topic | Recording | Status |
|---|---|---|---|
| Session 1 | Introduction to Rust | [Loom ↗](https://www.loom.com/share/folder/69cc455474cf45c891d4d43dd25a0143) | ✅ Notes ready |
| Session 2 | Rust Basics | [Google Drive ↗](https://drive.google.com/file/d/1jWbTlXqF8Z_VzeLJGISgqRaxj_aFt4dx/view?usp=sharing) | ⬜ Notes pending transcript |
| Session 3 | Ownership, Borrowing & Memory | [Google Drive ↗](https://drive.google.com/file/d/1SgKLgvU9qtFQhkBqTyWHgEG9IR34K-sJ/view?usp=sharing) | ⬜ Notes pending transcript |
| Session 4 | Collections, Enums & Error Handling | [Google Drive ↗](https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing) | ⬜ Notes pending transcript |

---

## How it works

Each session has three pages:
1. **Landing** — what the session covers, recording link, goal
2. **Lesson notes** — key concepts in plain English (requires transcript to generate)
3. **Exercises** — practice tasks and 3 outcome checks

Complete the outcome checks before moving to the next session.
```

- [ ] **Write `docs/learn-rust/rust-solana/index.mdx`**

```mdx
---
title: "Learning Rust for Solana"
description: "17 lessons from Rust basics to building Solana payment agents."
---

# Learning Rust for Solana

**North star:** Build Solana programs in Rust that agents can use to accept and process payments on-chain.

Every lesson exists to serve that goal. If a concept doesn't connect to it — it doesn't belong here.

---

## Two Phases

### Phase 1 — Rust Fundamentals (Lessons 1–8)
Learn the language. Everything on Solana is written in Rust — you need this foundation first.

### Phase 2 — Solana Fundamentals (Lessons 9–17)
Learn the network. Rust meets blockchain — accounts, programs, payments, all of it.

---

## Lessons

*(Lesson pages will appear here as YouTube sources are submitted and transcripts are generated.)*

Submit YouTube links via the [intake form](http://127.0.0.1:4322) to start building lesson pages.
```

- [ ] **Write `docs/ai/index.mdx`**

```mdx
---
title: "AI"
description: "Resources and lessons for learning AI tools, workflows, and concepts."
---

# AI

Tools, workflows, and concepts for building and working with AI — written in plain English.

---

## Subjects

### 🤖 AI Tooling
Practical AI tools, how to use them, and how to build workflows around them.

→ [Go to AI Tooling](./ai-tooling)
```

- [ ] **Write `docs/ai/ai-tooling/index.mdx`**

```mdx
---
title: "AI Tooling"
description: "Practical tools and workflows for working with AI."
---

# AI Tooling

Practical lessons on AI tools — what they do, when to use them, and how to build workflows around them.

---

## Lessons

*(Lessons will appear here as sources are submitted and processed.)*

Submit links via the [intake form](http://127.0.0.1:4322) to queue sources for this course.
```

- [ ] **Commit**

```bash
git add docs/learn-rust/index.mdx docs/learn-rust/rust-school/index.mdx docs/learn-rust/rust-solana/index.mdx docs/ai/
git commit -m "feat: add course landing pages for learn-rust and ai umbrellas"
```

---

## Phase 6 — generate.mjs (Pipeline Script)

Takes a transcript file + a template name + a course → writes a completed content file to the right folder.

**File:** `pipeline/generate.mjs`

- [ ] **Write `pipeline/generate.mjs`**

```javascript
#!/usr/bin/env node
// Usage: node pipeline/generate.mjs --input <transcript-file> --template <type> --course <course> [--name <output-name>]
// Types: lesson | youtube-script | instagram | article | source-viewer
// Courses: rust-school | rust-solana | ai-tooling

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

const OUTPUT_DIRS = {
  "lesson":         (course, name) => path.join(ROOT, "docs", courseToPath(course), name),
  "youtube-script": (_course, name) => path.join(ROOT, "content", "scripts", "youtube", `${name}.md`),
  "instagram":      (_course, name) => path.join(ROOT, "content", "scripts", "instagram", `${name}.md`),
  "article":        (_course, name) => path.join(ROOT, "content", "articles", `${name}.md`),
  "source-viewer":  (_course, name) => path.join(ROOT, "docs", "sources", `${name}.mdx`),
};

const TEMPLATE_FILES = {
  "lesson":         "lesson-synthesis.mdx",
  "youtube-script": "youtube-script.md",
  "instagram":      "instagram.md",
  "article":        "article.md",
  "source-viewer":  "source-viewer.mdx",
};

function courseToPath(course) {
  const map = {
    "rust-school":  "learn-rust/rust-school",
    "rust-solana":  "learn-rust/rust-solana",
    "ai-tooling":   "ai/ai-tooling",
  };
  return map[course] || course;
}

function parseArgs() {
  const args = process.argv.slice(2);
  const get = (flag) => {
    const i = args.indexOf(flag);
    return i !== -1 ? args[i + 1] : null;
  };
  return {
    input:    get("--input"),
    template: get("--template"),
    course:   get("--course"),
    name:     get("--name"),
  };
}

async function main() {
  const { input, template, course, name } = parseArgs();

  if (!input || !template || !course) {
    console.error("Usage: node generate.mjs --input <file> --template <type> --course <course> [--name <name>]");
    console.error("Types: lesson | youtube-script | instagram | article | source-viewer");
    process.exit(1);
  }

  if (!OUTPUT_DIRS[template]) {
    console.error(`Unknown template type: ${template}`);
    console.error(`Valid types: ${Object.keys(OUTPUT_DIRS).join(", ")}`);
    process.exit(1);
  }

  const transcript = await fs.readFile(path.resolve(input), "utf8");
  const templatePath = path.join(ROOT, "templates", TEMPLATE_FILES[template]);
  const templateContent = await fs.readFile(templatePath, "utf8");

  const outputName = name || path.basename(input, path.extname(input));
  const outputPath = OUTPUT_DIRS[template](course, outputName);

  // For lesson type, create the directory and write as lesson.mdx inside it
  if (template === "lesson") {
    await fs.mkdir(outputPath, { recursive: true });
    const outFile = path.join(outputPath, "lesson.mdx");
    const output = `${templateContent}\n\n---\n\n<!-- Source transcript: ${input} -->\n<!-- Generated: ${new Date().toISOString()} -->\n`;
    await fs.writeFile(outFile, output, "utf8");
    console.log(`Written: ${outFile}`);
  } else {
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    const output = `${templateContent}\n\n---\n\n<!-- Source transcript: ${input} -->\n<!-- Generated: ${new Date().toISOString()} -->\n`;
    await fs.writeFile(outputPath, output, "utf8");
    console.log(`Written: ${outputPath}`);
  }

  console.log(`Template: ${template}`);
  console.log(`Course:   ${course}`);
  console.log(`\nNext step: Fill in the template sections using the transcript at: ${input}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
```

- [ ] **Test: generate a YouTube script from the Session 1 transcript**

```bash
node pipeline/generate.mjs \
  --input pipeline/transcripts/rust-school/session-1-transcript.txt \
  --template youtube-script \
  --course rust-school \
  --name session-1-intro
```

Expected: `Written: content/scripts/youtube/session-1-intro.md`

- [ ] **Test: generate a lesson file**

```bash
node pipeline/generate.mjs \
  --input pipeline/transcripts/rust-school/session-1-transcript.txt \
  --template lesson \
  --course rust-school \
  --name session-1
```

Expected: `Written: docs/learn-rust/rust-school/session-1/lesson.mdx`

- [ ] **Test: verify error on bad template type**

```bash
node pipeline/generate.mjs --input somefile.txt --template badtype --course rust-school
```

Expected: error message listing valid types, exit code 1.

- [ ] **Update intake form to send `N/A` transcript status for text sources**

In `weblayout/public/app.js`, find the submit handler. Change:
```javascript
transcript_status: "Not Pulled"
```
To:
```javascript
transcript_status: ["X Post", "Article", "PDF"].includes(formData.type) ? "N/A" : "Not Pulled"
```

- [ ] **Test intake form with an X Post type** — confirm `transcript_status` is `N/A` in the submitted row.

- [ ] **Commit**

```bash
git add pipeline/generate.mjs weblayout/public/app.js
git commit -m "feat: add generate.mjs + set transcript_status N/A for text sources"
```

---

## Phase 7 — Mintlify Setup

- [ ] **Install Mintlify CLI**

```bash
npm install -g mintlify
```

- [ ] **Write `docs/mint.json`**

```json
{
  "name": "Buddy Tech",
  "logo": {
    "light": "/logo/light.svg",
    "dark": "/logo/dark.svg"
  },
  "favicon": "/favicon.svg",
  "colors": {
    "primary": "#f97316",
    "light": "#fb923c",
    "dark": "#ea580c"
  },
  "navigation": [
    {
      "group": "Learn Rust",
      "pages": [
        "learn-rust/index",
        {
          "group": "Rust School",
          "pages": [
            "learn-rust/rust-school/index",
            "learn-rust/rust-school/session-1/index",
            "learn-rust/rust-school/session-1/lesson",
            "learn-rust/rust-school/session-1/exercise",
            "learn-rust/rust-school/session-2/index",
            "learn-rust/rust-school/session-2/exercise",
            "learn-rust/rust-school/session-3/index",
            "learn-rust/rust-school/session-3/exercise",
            "learn-rust/rust-school/session-4/index",
            "learn-rust/rust-school/session-4/exercise"
          ]
        },
        {
          "group": "Learning Rust for Solana",
          "pages": [
            "learn-rust/rust-solana/index"
          ]
        }
      ]
    },
    {
      "group": "AI",
      "pages": [
        "ai/index",
        {
          "group": "AI Tooling",
          "pages": [
            "ai/ai-tooling/index"
          ]
        }
      ]
    },
    {
      "group": "Sources",
      "pages": []
    }
  ]
}
```

- [ ] **Test Mintlify locally**

```bash
cd docs && mintlify dev
```

Expected: site running at `http://localhost:3000`. Check that:
- Learn Rust landing page loads
- Rust School section shows all 4 sessions
- Session 1 has all 3 pages (landing, lesson, exercise)
- Sessions 2–4 show landing + exercise, lesson says "pending transcript"

- [ ] **Commit**

```bash
git add docs/mint.json
git commit -m "feat: add mint.json — Mintlify nav config"
```

---

## Phase 8 — Rewrite ARCHITECTURE.md

- [ ] **Rewrite `ARCHITECTURE.md`** to reflect the new structure (replace the Notion-based version)

Replace with content that matches the target repo structure from the spec. Key sections:
- Folder map (use the tree from the spec)
- Two-courses-one-pipeline table
- Three user journeys (Curator, Learner, Agent Creator)
- Start commands
- Supabase setup command

- [ ] **Commit**

```bash
git add ARCHITECTURE.md
git commit -m "docs: rewrite ARCHITECTURE.md — new docs/ structure, Mintlify, multi-output pipeline"
```

---

## Phase 9 — Update HANDOFF.md + ENGINEERING-HANDOFF.md

- [ ] **Update `HANDOFF.md`** — Current State section, Next Session checklist, Notion retirement status
- [ ] **Update `.vibebuddy/ENGINEERING-HANDOFF.md`** — new repo structure, pipeline commands, template locations
- [ ] **Commit**

```bash
git add HANDOFF.md .vibebuddy/ENGINEERING-HANDOFF.md
git commit -m "docs: update handoff docs — new architecture, Mintlify, pipeline plan"
```

---

## Completion Checklist

- [ ] Phase 1 — Folder structure created
- [ ] Phase 2 — Existing templates updated (lesson-synthesis.mdx, lesson-landing.mdx)
- [ ] Phase 3 — 5 new templates written (exercise, source-viewer, youtube-script, instagram, article)
- [ ] Phase 4 — Rust School docs populated (4 sessions × 3 pages)
- [ ] Phase 5 — Landing pages written (learn-rust, rust-school, rust-solana, ai, ai-tooling)
- [ ] Phase 6 — generate.mjs built and tested
- [ ] Phase 7 — Mintlify setup and running locally
- [ ] Phase 8 — ARCHITECTURE.md rewritten
- [ ] Phase 9 — HANDOFF.md + ENGINEERING-HANDOFF.md updated
