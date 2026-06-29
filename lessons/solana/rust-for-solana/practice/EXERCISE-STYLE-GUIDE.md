# EXERCISE STYLE GUIDE v2
## Rust for Solana — Practice Exercises (Functions, Ownership, Borrowing)

> Read this before writing or reviewing any exercise.
> If an exercise breaks a rule here, it gets rewritten before it goes into a draft file.

---

## 0. Context: what we are building toward

The learner is a non-technical founder who needs Rust to write Solana smart contracts.
Their agent will interact with two specific payment systems:

1. **Solana Subscriptions** — recurring payments via programmable delegation (PDAs, token accounts, delegate fields)
2. **X402** — per-request micropayments via HTTP (payment requirement JSON, facilitator verification)

Track B exercises are NOT random contract scenarios. Each one adds a piece of a **mini subscription-payment contract** that gradually grows as exercises progress.

The Track B story arc across Functions → Ownership → Borrowing:
- **Functions:** Build utility helpers (fee calculation, payment splitting, plan lookups)
- **Ownership:** Understand token movement (who owns what data, when ownership transfers)
- **Borrowing:** Safely access subscriber data without taking ownership (reading balances, checking plans)

---

## 1. Exactly one exercise format (every time)

Every exercise must follow this seven-part order. No skipping. No reordering.

```
### Exercise N — Concept Name

[Part 1] What concept + where it fits in the contract
  One sentence: what this exercise tests.
  One sentence: how this pattern shows up in a real contract.

[Part 2] Goal statement
  One sentence: what the code is TRYING to do (success looks like).

[Part 3] Concept explanation (2–4 sentences max)
  Define every term before using it. Use an analogy.

[Part 4] The broken / incomplete / starter code inside a fenced code block.

[Part 5] The task instruction, bold, on its own line.
  Must match one of the allowed instruction types (see Section 4).

[Part 6] Optional common-mistake callout
  Only if the qa-log shows the learner already tripped on it,
  or the instructor explicitly warned about it.

[Part 7] Collapsible answer block showing complete corrected code.
```

### Exercise title naming rule

The title must name the specific Rust action the learner performs — not the umbrella concept it lives under.

| Bad | Good |
|---|---|
| "Function scope" (when the task is calling a function) | "Calling a function" |
| "Ownership" (when the task is returning ownership) | "Returning ownership from a function" |
| "Borrowing" (when the task is removing mut) | "Removing an unnecessary mutable reference" |

The umbrella concept belongs in Part 1 as context, not in the title as the label.

---

### Exercise order rule

Exercises within each section must follow the exact teaching order the instructor used in `transcript-extract.md`. Do not reorganize.

The order in the transcript is intentional — each concept builds on the one before it. If exercises are reordered, the learner will hit code that references concepts they haven't seen yet.

Check `transcript-extract.md` → "Teaching order the instructor used" before writing any exercise set.

---

### Your Task format — exact order

Every "Your Task" section must follow this three-part order. No exceptions.

1. **Scenario sentence** — one sentence describing what the code is trying to do. Name the situation directly. ("A payment contract tracks...", "A function adds...", "Two variables need to be visible...")
2. **"Right now it fails because..."** — one sentence, its own paragraph, naming the specific reason it does not compile or run.
3. **Numbered steps** — direct imperative instructions. Start each step with a verb ("Set", "Remove", "Fill in", "Call"). No intro bridge before the list.

**Never use:** "The code wants to:" or "The code below wants to:" — code does not want things. The steps are direct instructions to the learner, not a description of what the code is attempting.

**Track A, Exercises 1–4:** No Solana or smart-contract context. Pure Rust scenarios only. Exercise 5 and all Track B exercises may include contract context.

**Example — bad:**
```
The code below wants to:
1. Set x to 5
2. Check that it equals 5

Right now it fails because x was declared but never given a value.
```

**Example — good:**
```
A variable x is declared but never given a value. Right now it fails because x has no value and cannot be used.

1. Set x to 5
2. Check that it equals 5
```

---

### Difference from v1

Part 1 now requires a second sentence linking the concept to contract reality. This keeps the learner anchored to why they are learning it.

**Good:**
> This exercise tests how function return types work. In a contract, helper functions like `calculate_fee` must return the right value or the payment math breaks.

**Bad:**
> This exercise tests function return types.

---

## 2. Goal before code (never the other way)

The learner cannot reason about a fix unless they know what success looks like. This was the root cause of the scope confusion in qa-log.md.

### Rule: goal sentence comes before every code block

- State what a working version would do in plain English.
- If there are two of something (two `println!`s, two variables), say why.
- Never make the learner infer purpose from structure.

**Bad:**
> Fix this so it compiles.

**Good:**
> This code tries to print the wallet address from two different scopes. Fix it so BOTH print statements can see `wallet`.

---

## 3. Plain English at 10th grade level

### Define before use

The first time a symbol, keyword, or type appears, define it in 1–2 sentences.

| Good | Bad |
|---|---|
| `i32` means a whole number that can be positive or negative. | `i32` is a signed 32-bit integer. |
| `mut` unlocks a variable so you can change its value later. | Use `mut` to make a variable mutable. |
| The `:` labels the type. The `=` puts the value inside. | Annotate the type with `:`. |

### Use the instructor's analogies

Borrow directly from the transcript:

| Concept | Analogy (from the video) |
|---|---|
| Stack memory | A stack of plates. Last in, first out. |
| Scope | A room. A variable only exists in the room where it was declared. |
| Move | Handing someone a physical object. Once you hand it over, you no longer have it. |
| Clone | Making a photocopy. Both people have their own independent copy. |
| Borrow / reference | Lending someone your house key. They can use the house, but you still own it. |

### Numbered rules stay numbered

When the instructor stated a concept as a numbered list of rules, reproduce them as a numbered list in Part 3 — not as prose.

**Bad:**
> In Rust, every value has one owner, only one at a time, and it gets dropped when the owner goes out of scope.

**Good:**
> Rust has three ownership rules:
> 1. Every value has exactly one owner.
> 2. There can only be one owner at a time.
> 3. When the owner goes out of scope, the value is dropped.

This applies to the ownership rules and borrowing rules — both are explicitly numbered in the transcript.

### Keep explanations tight

- 2–4 sentences max per explanation.
- Each sentence does one job. Don't stack ideas.
- If a concept needs more than 4 sentences, split into two exercises.

### No em dashes

Never use em dashes (—) anywhere in exercise content — explanations, task text, table cells, or answers. Use a comma or rephrase the sentence instead.

---

## 4. Instruction types from the transcript

The instructor uses specific constrained instructions that build reasoning skill. Every task instruction must be one of these types. Do not invent your own.

| Type | Pattern | When to use |
|---|---|---|
| **Fix with constraints** | "Don't modify the following two lines." "Don't remove a whole line." | The solution is constrained — learner must find the ONE change |
| **Fill in the blank** | "Fill in `___` so it compiles." | One specific piece of syntax is missing |
| **Multiple approaches** | "Use as many approaches as you can to make it work." | Concept has multiple valid solutions (clone, copy, etc.) |
| **Remove / comment** | "Remove something to make it work." "Comment one line to make it work." | The code has something extra that violates a rule |
| **Write from scratch** | "Write a function that..." (cite cold) | Final exercise in a track — tests full understanding |
| **Explain + fix** | "Explain why this fails, then fix it." | Borrowing rule violations, ownership moves |

### Multiple approaches — answer rule

When the instruction type is "multiple approaches," the answer block must show **every valid approach separately**, each with its own label and complete corrected code.

**Bad:**
```
Answer: Use .clone() on the string.
```

**Good:**
```
Approach 1 — Clone (deep copy):
[complete code]

Approach 2 — Use &str instead of String (Copy type):
[complete code]
```

Do not show only one approach when the instruction asked for multiple.

### Bad instruction types (don't use)

- "Fix the error" — too vague. Say which error or what rule is violated.
- "Make it work" — no constraint. The learner needs a boundary to reason within.
- "Rewrite this function" — too open-ended. Use constrained fixes instead until the "write cold" exercise.

---

## 5. Two tracks — Track A vs Track B

### Track A — Generic Rust

- Variable names: `x`, `y`, `s`, `result`
- Types: `i32`, `String`, `&str`
- Scenario: Abstract (adding numbers, printing strings)
- What it tests: The pure Rust concept in isolation
- Code complexity: Minimal — just the concept

### Track B — Progressive Contract

Track B is NOT isolated contract scenarios. It is a **single mini-contract** that grows across exercises.

**The contract story:**
- A subscription payment system where users subscribe to plans, and merchants collect payments.
- We are building the data structures and helper functions that would sit inside such a contract.

**Progression across sections:**

| Section | Track B builds | Example |
|---|---|---|
| Functions | Utility helpers | `calculate_fee`, `split_payment`, `plan_price` |
| Ownership | Data ownership | Who owns the subscriber record? How does a payment move between wallet and merchant? |
| Borrowing | Safe reading | Reading subscriber plans, checking balances, verifying subscriptions without taking ownership |

### Track B rules

1. **Variable names are contract-domain:** `amount`, `wallet`, `plan`, `treasury`, `creator`, `subscriber`, `merchant`, `lamports`
2. **Types are realistic:** `u64` for lamports, `&str` for addresses
3. **Scenarios are concrete:** processing a payment, checking a subscription, splitting fees
4. **The fix is the SAME concept as Track A.** Track B is not harder. It is the same Rust concept wearing contract clothes.
5. **No Anchor-specific syntax yet.** No `AccountInfo`, no `ctx.accounts`. Raw Rust types only.
6. **Every exercise adds one new piece.** The same contract grows. Earlier exercises set up data that later exercises use.

### Track A + B pairing rule

Every concept from the transcript that gets an exercise must map to both tracks:

- If Functions covers "return type annotation," Track B tests `calculate_fee` returning a `u64`.
- If Ownership covers "moving into a function," Track B tests `process_payment` taking ownership of a `String` wallet address.
- If Borrowing covers "immutable reference," Track B tests `get_plan_price` reading a plan without taking it.

---

## 6. Rules for what NOT to do

### Don't drop them into broken code without context
- ❌ Code first, explanation second
- ✅ Goal first, concept second, code third

### Don't use unexplained structural choices
- ❌ Two `println!` calls with no reason
- ❌ Inner `{ }` block with no stated purpose
- ✅ Always say WHY the structure is there

### Don't assume they'll infer the goal from the error
- ❌ "Fix the error"
- ✅ "Fix the error so the contract helper returns the fee to the caller"

### Don't make the fix obvious from the explanation
- ❌ Explaining the exact fix in the concept paragraph
- ✅ Explain the concept + the goal — let them reason to the solution

### Don't use `:` and `=` without defining which does what
- ❌ "Add a type annotation with `:`"
- ✅ "The `:` labels the type. The `=` puts the value inside. They are two separate jobs."

### Don't use jargon without defining it first
- ❌ "This violates the borrowing rules"
- ✅ "This breaks rule 1 of borrowing: either one mutable reference OR any number of immutable ones — but never both."

### Don't overload one exercise with multiple new concepts
- ❌ Testing ownership + mutability + scope at once
- ✅ One new concept per exercise. Stack in order.

### Don't write answers that skip steps
- ❌ Answer: "Move `y` out of the block"
- ✅ Answer shows complete corrected code + one-line note explaining WHY

The transcript confirms this: the instructor names the compiler error or concept first, then steps through the fix line by line. Answers should follow the same order — say what rule was violated, then show the correction.

### Don't invent transcript content
- ❌ Teaching concepts the instructor never covered
- ✅ Source ONLY from transcript-extract.md

---

## 7. Checklist before marking an exercise done

- [ ] Exercise order matches the teaching order in transcript-extract.md
- [ ] Title names the specific action, not the umbrella concept
- [ ] Goal sentence comes BEFORE the code block
- [ ] Part 1 has two sentences: concept + contract connection
- [ ] Every new term defined in 1–2 sentences before appearing in code
- [ ] Numbered rules (ownership, borrowing) stated as a numbered list, not prose
- [ ] Explanation is 2–4 sentences, no longer
- [ ] Task instruction matches one of the allowed types (Section 4)
- [ ] If instruction type is "multiple approaches," answer shows every approach with a label
- [ ] Answer states the violated rule first, then shows the corrected code
- [ ] Track B uses the progressive contract story (not an isolated scenario)
- [ ] No invented concepts — everything traceable to transcript-extract.md
- [ ] 10th grade plain English — no jargon without definition
- [ ] Common-mistake callout included if qa-log shows prior confusion

---

## 8. How this guide fixes the gaps in 01-variables.md

| Gap in variables file | How this guide fixes it |
|---|---|
| Exercise 3 (Scope) never stated the goal before code. Learner didn't know why there were two `println!`s. | Rule 2: goal required before code. |
| Some explanations were lecture-length. | Rule 3: 2–4 sentences max. |
| No common-mistake callouts in most exercises. | Part 6: include callouts when qa-log shows confusion. |
| Track B exercises were thin (renamed variables only). | Section 5: Track B is progressive contract, not isolated scenarios. |
| Terms used before definition (e.g., "shadowing" appeared without pre-explanation). | Rule 3: define-before-use, every time. |
| "So what?" was unclear — learner didn't see how variables connect to contract writing. | Part 1 now requires a contract-connection sentence. |
| Task instructions were vague. | Section 4: only 6 allowed instruction types, matched to transcript. |
| Exercise 4 (Function scope) — title said "Function scope" but the task was calling a function. Learner correctly asked "how is this related to function scope?" because it wasn't. The scope concept was background, not the fix. | Title naming rule in Section 1: title must name the specific action, not the umbrella concept. |
| Exercise 4 description explained scope theory before explaining what to do. Learner couldn't connect the explanation to the fix. | Rule 2 + Section 6: goal before code, never drop learner into theory without telling them what success looks like first. |

---

## 9. Example exercise written to this guide

Below is a mock exercise showing every part in correct order, including the contract-context sentence in Part 1.

---

### Exercise 3 — Moving Ownership Into a Function (mock example)

This exercise tests what happens when ownership moves into a function. In a real contract, when `process_payment` takes a subscriber's wallet address, the caller loses access to it unless ownership is returned.

A contract needs to print the wallet address both before and after calling a helper function. Right now it fails because ownership was moved into the helper and never returned.

In Rust, when you pass a `String` as a function argument, **ownership moves** into that function. The caller's variable is no longer valid. Think of it like handing someone a physical letter — once you hand it over, you no longer have it.

```rust
fn main() {
    let wallet = String::from("ABC123");

    print_wallet(wallet);

    println!("Wallet after call: {}", wallet); // ❌ won't compile
}

fn print_wallet(w: String) {
    println!("Wallet inside function: {}", w);
}
```

**Fix this so BOTH print statements work. Don't remove either println! line.**

<details>
<summary>Answer</summary>

The helper function must return the argument to give ownership back:

```rust
fn main() {
    let wallet = String::from("ABC123");

    let wallet = print_wallet(wallet);

    println!("Wallet after call: {}", wallet);
}

fn print_wallet(w: String) -> String {
    println!("Wallet inside function: {}", w);
    w
}
```

</details>

---

**End of style guide.**
