# Learning Log — Variables

Errors made during practice + progress over time.

---

## Progress Tracker

| Exercise | First attempt | Notes |
|---|---|---|
| A1 — Binding | ❌ | Wrote `let x: 5` — confused `:` with `=` |
| A2 — Mutability | |  |
| A3 — Scope | |  |
| A4 — Function scope | |  |
| A5 — Shadowing | |  |
| A6 — Shadowing + mutability | |  |
| A7 — Unused variables | |  |
| A8 — Destructuring | |  |
| A9 — Destructuring assignment | |  |
| A10 — Write cold | |  |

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
