# Learner Profile

> Read this before writing or reviewing any exercise. Updated as the learner progresses.
> Also read `learning-log.md` and `qa-log.md` for specific mistakes and Q&A history.

---

## Who This Is

Non-technical founder learning Rust to write a Solana subscription payment contract. No prior programming background. Intelligent and motivated — not technical. Needs 10th grade plain English at all times.

---

## How They Learn Best

- **Needs the goal explained first.** Before seeing broken code, they need to know what the code is TRYING to do. Without that, they can't reason about what to fix or why.
- **Gets confused by unexplained setup choices.** If the exercise has two `println!` calls, explain why. If the fix involves moving something, explain what problem that solves. Never leave structural choices unexplained.
- **Benefits from short definitions before the exercise.** A 1-2 sentence plain-English explanation of the concept before the code helps more than a long lesson recap.
- **Learns by doing, not by reading.** Keep explanations tight — enough to unlock the exercise, not a full lecture.

---

## Known Confusion Points (updated as discovered)

| Concept | What confused them | What helped |
|---|---|---|
| `:` vs `=` in variable declarations | Wrote `let x: 5` — thought `:` assigns the value | `:` is the type label, `=` is the value. Two separate jobs. |
| Scope + two `println!` calls | Didn't know why there were two printlns or why moving `y` fixed anything | Exercise needs to state the goal upfront: "we want BOTH lines to print y" |

---

## What to Avoid in Exercises

- **Don't drop them into broken code without context.** Always explain what the code is supposed to do first.
- **Don't use unexplained structural choices.** Two `println!`s, two variables, two blocks — all need a reason stated.
- **Don't assume they'll infer the goal from the error.** Rust errors are cryptic. They need the human explanation first.
- **Don't make the fix obvious from the explanation.** Explain the goal and the concept — let them figure out the solution.

---

## Exercise Format That Works

1. **One sentence: what concept this tests**
2. **One sentence: what the code is TRYING to do (the goal)**
3. **Short plain-English explanation of the concept (2-4 sentences max)**
4. **The broken/incomplete code**
5. **The task instruction** (Fix this / Fill in the blank / Write from scratch)
6. **Optional: common mistake callout** (what NOT to do)
7. **Collapsible answer**

The explanation in step 3 should tell them enough to reason about the fix — not give them the answer, but give them the mental model.

---

## Progress

| File | Status | Notes |
|---|---|---|
| `01-variables.md` | In progress | Completed A1, A2. Stuck on A3 — scope explanation unclear |
| `02-functions.md` | Not built | Pending style guide + extract review |
| `03-ownership.md` | Not built | Pending style guide + extract review |
