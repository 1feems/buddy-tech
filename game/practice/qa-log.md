# Q&A Log — Practice Sessions

Every question asked during exercises + the explanation given. Potential source material for an error-explanation tool.

---

## Format

```
**Q:** [what the user asked or the error they hit]
**Context:** [which exercise, what they were trying to do]
**A:** [explanation given]
**Core insight:** [one sentence — the thing that actually unstuck them]
```

---

## Variables (01-variables.md)

### 2026-06-11

### 2026-06-11

**Q:** "description make snot sense and hard to tie tthe excericsise i dont know hwat to do"
**Context:** A4 — Function scope. User read the description and couldn't connect it to what they were supposed to fix.
**A:** The description explains scope theory but the actual task is just calling a function. Told user to ignore the framing and focus on one action: add `define_x();` inside main.
**Core insight:** Explaining *why* something is scoped is less useful than showing *what action* makes it work. Lead with the action.

**Q:** "how is that related to function scope"
**Context:** A4 — after re-explanation, user still couldn't see the connection between the exercise title and what they were doing.
**A:** Honestly it's not — the exercise is titled "Function scope" but the actual task is calling a function. The scope concept is background context, not the fix. The exercise description conflated the two and made it harder.
**Core insight:** The exercise title and description were misleading. User wasn't confused — the exercise was poorly framed.

---

### 2026-06-10

**Q:** Why is `let x: 5` wrong?
**Context:** A1 — Binding. First attempt.
**A:** In Rust, `:` is for the *type*, not the value. `let x: i32` means "x is of type i32." The `=` sign is what assigns the value. So `let x = 5` gives x the value 5, and `let x: i32 = 5` does both at once.
**Core insight:** `:` = type label, `=` = value assignment. They are different jobs.

---

**Q:** Why does the fix require moving `y` outside the inner block? And why are there two `println!` calls — it seemed like one would do?
**Context:** Exercise 3 — Scope. The exercise showed broken code with `y` declared inside `{ }` and two `println!` calls. The task wasn't clear.
**A:** The exercise is testing that a variable declared inside `{ }` can't be used outside it. The two `println!` calls are both trying to print `y` — one inside the block (works), one outside (fails because `y` is gone). The fix is to move `y` out of the block so both calls can see it. The exercise never explained this goal upfront, which is why it was confusing.
**Core insight:** Always explain what the code is TRYING to do before showing the broken version. Without knowing the goal, you can't reason about the fix.

---
