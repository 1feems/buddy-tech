# Exercise — [Lesson/Session Number]: [Title]

> **What you are practicing:** [one concept, one sentence — plain English]
> **Estimated time:** [X minutes]
> **Where to code:** Rust Playground — play.rust-lang.org

<!--
LLM POPULATION INSTRUCTIONS

Purpose:
Create a hands-on coding exercise for a beginner student. This is not a lesson explanation.
The student already read the lesson and study guide. Now they practice by writing real code.

Required inputs:
1. Transcript or lesson source — to understand what was taught.
2. Lesson page — to see what concepts were covered.
3. Study guide — to see what terms and skills were introduced.
4. Exercise Q&A doc if one exists — use real student confusions to improve explanations.

Before writing:
- Pick ONE concept from the lesson to practice. Do not try to practice everything at once.
- Choose the concept the student is most likely to struggle with or forget.
- Default to the Rust Playground for all exercises until the lesson topic requires multiple files.
  Switch to Terminal only when the exercise genuinely needs a project structure (modules in
  separate files, crates, Cargo dependencies).
- Write starter code that gives the student a running start — not a blank file.
- Every step should be one action. Never combine two actions into one step.
- Write at a 10th grade reading level. Define any term before using it.
- Show the full program in every step — never show just a snippet the student has to slot in.
- The "What You Should See" section must show the exact output if the code is correct.
- Stretch Challenge is optional but always include one.
- Solana Connection is always required — even one sentence.

Learner profile — always apply these rules:
- This learner asks WHY, not just WHAT. Every step needs a "Why this step exists" line.
- Distinguish syntax (required Rust symbols) from custom text (words the learner chose) in
  every println! call. Learners do not know which parts they can change.
- Never introduce a concept before showing the problem it solves. Show the pain, then the fix.
  Example: show integer division truncating (5/2=2) BEFORE introducing f64.
- Use execution timelines when a variable changes value — show state before and after.
- The learner responds to: "top to bottom", "starting value", "this is just a label".

Playground vs Terminal:
- Use Playground: data types, variables, functions, mutability, control flow, basic structs,
  enums, pattern matching, error handling, traits, closures, iterators.
- Use Terminal: modules in separate files, crates, multi-file projects, Cargo dependencies.

Writing style:
- Plain English. One action per step.
- Use "Paste this into the playground:" or "Replace everything with this:" before code blocks.
- After every code block: "What this means:" (what each new part does) + "Why this step exists:" (why you need it at all).
- Do not use jargon without defining it first.
-->

---

## What You Are Building

[One short paragraph. Plain English. What will the student write, what will it do, and why it matters.
No more than 3 sentences. No jargon.]

---

## Before You Start

- [ ] Read the lesson page for this lesson
- [ ] Read the study guide for this lesson
- [ ] Open the Rust Playground: **play.rust-lang.org**

---

## Starter Code

Paste this into the playground and hit **Run** to make sure it works before you start:

```rust
fn main() {
    // your code goes here
}
```

You should see no errors. Now follow the steps below.

---

## Steps

### Step 1: [Action — one clear thing to do]

Replace everything in the playground with this:

```rust
fn main() {
    // [code for this step — always show the full program]
}
```

**What this means:**
- `[term]` — [plain English definition. One sentence.]
- `[term]` — [plain English definition. One sentence.]

**Why this step exists:**
[One or two sentences. Answer the question "why not just do the simpler thing?"]

Hit **Run**.

---

### Step 2: [Action — one clear thing to do]

Replace everything in the playground with this:

```rust
fn main() {
    // [updated full program — always show everything, never just a snippet]
}
```

**What this means:**
- `[term]` — [definition]

**Why this step exists:**
[Explain the real need. Show the problem it solves if possible.]

Hit **Run**.

---

### Step 3: [Action — one clear thing to do]

[Continue as needed. Most exercises need 3–5 steps.]

---

## How Rust Read Your Code

[Use this section when a variable changes value across steps. Show a timeline table so the
learner can see the state of the program at each point. Skip this section if no values change.]

Rust runs your code top to bottom, one line at a time. Here is what happened:

| Line | What Rust did | Value of [variable] |
|---|---|---|
| `let [mut] variable = X;` | Created the variable. Starting value: X | X |
| `variable = Y;` | Updated the value | Y |
| `println!(...)` | Printed the current value | Y |

---

## Reading a `println!` Line

[Include this section whenever `println!` appears for the first time in an exercise, or when
it uses `{}`. Remove it from later exercises once the learner is comfortable.]

When you see:

```rust
println!("My balance is: {}", balance);
```

Here is what each part does:

| Part | What it is | Can you change it? |
|---|---|---|
| `println!` | The print command — required Rust syntax | No |
| `"My balance is: {}"` | Your custom text — you wrote this | Yes — change the words inside the quotes |
| `{}` | A placeholder — Rust swaps this for the variable value | No — keep the curly braces |
| `,` | Separates the template from the value | No |
| `balance` | The variable whose value fills the `{}` | Yes — use any variable name here |

---

## What You Should See

If your code is correct, the output panel at the bottom of the playground will show:

```text
[exact expected output]
```

If you see something different, check the Common Mistakes section below.

---

## Common Mistakes

| Mistake | What happens | Fix |
|---|---|---|
| [e.g. Forgetting `mut` when changing a variable] | [e.g. Error: cannot assign twice to immutable variable] | [e.g. Add `mut` after `let` on that variable] |
| [mistake] | [what happens] | [fix] |
| [mistake] | [what happens] | [fix] |

---

## Stretch Challenge

This is optional. Try it when you feel confident with the steps above.

[One clear harder task. One sentence.]

---

## Solana Connection

[One or two sentences connecting this concept to Solana. Name a real thing in Solana that uses this.]
