# Learning Log — Variables

Errors made during practice + progress over time.

---

## Progress Tracker

| Exercise | First attempt | Notes |
|---|---|---|
| A1 — Binding | ❌ | Wrote `let x: 5` — confused `:` with `=` |
| A2 — Mutability | ✅ |  |
| A3 — Scope | ⚠️ | Exercise wording was confusing — didn't explain the goal upfront. Needed clarification on why there were two println! calls |
| A4 — Function scope | ❌ | Defined the function twice instead of calling it. Put `charge_fee()` before the `{` instead of inside it. Needed to see the answer. |
| A5 — Shadowing | ⚠️ | Got the exercise but needed a real-use-case explanation before it clicked. |
| A6 — Shadowing + mutability | ⚠️ | Needed logic re-explained. Confused why x starts at 1 not 7, and what `let x = x` means. |
| A7 — Unused variables | ✅ | Got the `{}` placeholder exercise first try after concept was explained through conversation. |
| A8 — Destructuring | 🔁 | Concept needed explaining first. Got it once reframed as "just naming the values." Got the Solana subscription version one shot. |
| A9 — Destructuring assignment | ⚠️ | Got it second try. First attempt wrapped variable names in quotes inside assert_eq! — same confusion as before, quotes = text not variable name. |
| A10 — Write cold | 🔄 | In progress. Got structure right. Missing quotes on "ABC123" and doubling line not written yet. Paused. |

✅ = got it first try · ⚠️ = needed a hint · ❌ = made a mistake · 🔁 = came back and fixed it

---

## Mistakes Log

### 2026-06-10

**Mistake 1 — Confusing `:` with `=`**

Wrote `let x: 5` instead of `let x = 5` or `let x: i32 = 5`.

The `:` is for the type. The `=` is for the value.
- `let x: i32` → "x is of type i32"
- `let x = 5` → "x holds the value 5"
- `let x: i32 = 5` → both at once

---

**Mistake 2 — Copying the markdown fence**

Pasted ` ```rust ` along with the code into the Playground — got error: `unknown start of token: backtick`.

The ` ``` ` lines are GitHub formatting, not code. Always start copying from `fn main()`.

---

### 2026-06-12

**Mistake 3 — Defining a function instead of calling it**

On Exercise 4 (Function Scope), wrote `fn load_wallet()` inside `main` instead of `load_wallet();`.

Defining a function (`fn load_wallet() { }`) creates it. Calling a function (`load_wallet();`) runs it. The function was already defined below `main` — only needed to call it.

---

**Mistake 4 — Putting code before the opening curly brace**

Wrote:
```
fn main()
    charge_fee()
{
```

instead of:

```
fn main() {
    charge_fee();
}
```

The `{ }` are the body of the function. Everything `main` does goes inside them. The `()` after `main` is just for parameters — always empty for `main`. Code placed before `{` is outside the function entirely.

---

**Mistake 5 — Missing quote marks on string values**

On Exercise 5 (Shadowing), wrote `let name = basic` instead of `let name = "basic"`.

Without quotes, Rust thinks `basic` is a variable name, not a text value. Text always needs `" "` around it. Numbers don't.

---

**Exercise 6 — Shadowing + Mutability questions (verbatim)**

Q: "why is it let mut x: i32 = 1; and not let mut x = 7, also why is the answer let x = x; is the exercise off or me"
- Did not understand why the variable starts at 1 and gets changed to 7 on a separate line instead of starting at 7
- Did not understand that `let x = x` is the shadow — it creates a new locked x using the current value

Q: "yeah but where does the 3 come in"
- Did not recognise `x += 3` as the bug — saw it as part of the intended logic rather than the broken line

Q: "looking at this alone would i know what to fix"
- Unsure if the compiler error would be enough to guide them without explanation

**Knowledge level note:** User is not yet reading code top to bottom and tracing what each line does independently. Needs the sequence explained step by step before the bug becomes obvious.

**What worked:** Switching to a real-life payment example (price = 500, updated to 1000, then locked) made the concept click immediately. Abstract variable names like `x` make it harder. Real scenarios like subscriptions and payments land faster — then connect to blockchain after.

---

**Concept note — Shadowing real use case**

Got the exercise but didn't understand why shadowing exists. It clicked with this example: when a payment amount comes in as text `"1000000"`, you shadow it with a parsed number so you can keep using the same name instead of `amount_text` and `amount_number`.

```rust
let amount = "1000000";
let amount: u64 = amount.parse().unwrap();
```

---
