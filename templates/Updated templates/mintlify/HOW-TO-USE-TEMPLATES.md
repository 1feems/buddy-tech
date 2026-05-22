# How to Use These Templates

> Read this before generating any session page.
> Following these instructions is what separates pages that actually teach from pages that just look like they teach.

---

## The Four Pages Per Session

Every session gets exactly four pages. Generate them in this order — each one depends on the previous.

| Order | Page | File | Generated from |
|---|---|---|---|
| 1 | Lesson | `lesson.mdx` | Cleaned transcript + COURSE.md |
| 2 | Exercise | `exercise.mdx` | Lesson page (pick one concept) |
| 3 | Homework | `homework.mdx` | Sessions Inventory + lesson page |
| 4 | Learning Guide | `learning-guide.mdx` | All three above |

---

## Before You Generate Anything

Have these open:
1. The cleaned transcript for this session (`pipeline/transcripts/rust-school/cleaned/`)
2. The Sessions Inventory entry for this session (`pipeline/transcripts/rust-school/Sessions Inventory.txt`)
3. The COURSE.md entry for this lesson (for Solana connections and learning goals)
4. An existing session page for reference (session-4 is the most complete)

---

## Lesson Page — Critical Instructions

### The Builds On field
Fill in the specific concepts from previous sessions the student needs. Do not leave it blank. A student who opens this page without that knowledge will be lost halfway through.

Example: `Builds on: Session 3 — ownership and borrowing, Session 4 — enums and match`

### Key Concepts section
- Replace every `## [Concept N]` placeholder with the actual concept name from the session
- Keep each concept self-contained — write it as if the student skipped the one above
- Add or remove `##` blocks to match the session. Do not force content into three concepts if there are six

### Syntax Breakdown
- Close the code block with ` ``` ` after the example code — the template marks where this goes
- After the code block, explain each keyword, structure choice, and thing to notice
- The code block should be complete and runnable, not a fragment

### Step-by-Step Walkthrough — the most important section to get right
This section fails most often. Do not write a paragraph describing what the code does. Trace through it line by line with numbered steps.

**Wrong:**
> The deposit method adds the amount to the balance and the wallet is updated.

**Right:**
> 1. `let mut w = Wallet::new("Alice")` — creates a Wallet. owner = "Alice", balance = 0. Stored on the heap.
> 2. `w.deposit(500)` — Rust passes &mut w as self. self.balance changes from 0 to 500.
> 3. `w.show()` — prints "Alice — balance: 500" to the terminal.

One numbered step per meaningful line of code. Name what changes in memory or output at each step.

### Common Mistakes
Show broken code and fixed code side by side. Do not describe mistakes in prose — a student needs to see the exact error they will get and the exact fix.

### Solana Relevance
Name something specific. Not "Rust structs are used in Solana." Instead: "When you define `#[account] pub struct PaymentAccount { pub balance: u64 }` in Anchor, that is a Rust struct. The fields you define here are stored on-chain as serialised bytes."

---

## Exercise Page — Critical Instructions

### Pick one concept
The exercise covers one concept from the lesson, not all of them. Pick the most important one — the concept the student needs to be able to write from scratch before moving on.

### Steps must be one action each
Read every step you write and ask: does this require the student to do more than one thing? If yes, split it.

**Wrong:** "Create a struct with three fields and implement a method that prints the balance."

**Right:**
1. Define a struct called `Wallet` with a `balance` field of type `u64`.
2. Add a second field `owner` of type `String`.
3. In `fn main`, create an instance: `let w = Wallet { owner: String::from("Alice"), balance: 0 };`
4. Print the balance with `println!("{}", w.balance);`
5. Run `cargo run` — you should see: `0`

### Fill in the "if you get stuck" line
Replace `[Section Name]` with the actual section from this session's lesson page the student should re-read. Make it specific.

Example: `If you are stuck on step 3, re-read the **Creating an Instance** section on the lesson page.`

### Outcome Check
Write three specific checks, not generic ones. The student should only be able to check these if they genuinely understood this session's concept.

**Wrong:** `- [ ] I understand the syntax`

**Right:** `- [ ] I can write a struct with named fields and create an instance without looking at the lesson`

---

## Homework Page — Critical Instructions

### What You Already Know section
List the 2–3 concepts from the lesson the homework actually uses. This orients the student and is their signal to go back if something is unclear.

### Steps — add as many as needed
The template scaffolds 4 steps. Most session homework needs 5 or 6. Do not cut scope to fit three steps. Add `## Step 5`, `## Step 6` etc. as needed.

### Starter code
The starter code for each step should give the student enough structure to make progress without giving away the solution. The right level: they can see the shape of what they are building, but they still have to write the logic themselves.

### Completion Checklist — must be session-specific
Delete the generic items from the template. Every item in the checklist should only be checkable if the student completed and understood this specific session.

**Wrong:** `- [ ] I understand the Rust concepts involved`

**Right:** `- [ ] My Block struct contains a Vec<Transaction> and the program compiles`
**Right:** `- [ ] add_transaction uses &mut self and I can explain why`

### Debugging Hints
Copy the most common compiler errors the student will hit doing this homework. Paste the exact error message, then give a one-line pointer. Do not give the solution — just tell them where to look.

---

## Learning Guide — Critical Instructions

### Replace every concept placeholder
Replace every `[Replace with Concept N name from this session]` with the actual concept name before the file is published. The student should see "Explain structs in plain English" not "Explain Concept 1."

### Add hints for every section
Every section has a `> Hint:` line. Fill it in with a specific, session-relevant prompt. The hint is not the answer — it tells the student what kind of answer is expected and what to think about.

**Wrong hint:** `> Hint: Think about what you learned.`

**Right hint:** `> Hint: What is the difference between a struct definition and an instance? Use the blank form analogy if it helps.`

### Active Recall Checklist — must be session-specific
Same rule as homework. Delete the generic items. Write checks that are only possible if the student understood this session.

### Common sticking points hint
In the "What Confused Me" section hint, list the 2–3 things students most commonly get wrong in this session. Pull these from the Common Mistakes section of the lesson page.

---

## Quality Check Before Publishing

Before a page goes live, verify:

**Lesson:**
- [ ] Builds on field is filled in
- [ ] All `[Concept N]` placeholders replaced with real names
- [ ] Code block in Syntax Breakdown is properly closed
- [ ] Step-by-Step Walkthrough is numbered, line-by-line — not a paragraph
- [ ] Common Mistakes shows broken code AND fixed code
- [ ] Solana Relevance names a specific struct, function, or pattern

**Exercise:**
- [ ] "Before You Start" names the concept being practised
- [ ] Every step is one action only
- [ ] "If you get stuck" line names the actual lesson section
- [ ] Success output is shown exactly
- [ ] Outcome Check items are session-specific

**Homework:**
- [ ] "What You Already Know" lists the actual concepts used
- [ ] Enough steps for the full project (4–6 minimum)
- [ ] Starter code is present for each step
- [ ] Completion Checklist items are session-specific
- [ ] No "LLM fills" or other internal labels visible

**Learning Guide:**
- [ ] All concept name placeholders replaced
- [ ] Every `> Hint:` line filled in with session-specific prompt
- [ ] Active Recall items are session-specific
- [ ] "What Confused Me" hint lists actual sticking points for this session
