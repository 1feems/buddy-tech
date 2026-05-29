# Study Guide — Lesson 1: Rust Data Types and Variables

> Use this after watching "Beginner's Guide to Rust Data Types and Variables", reading the synthesis, and reviewing the post-lesson Q&A.
> Goal: remember the lesson, understand confusing parts, and practice the core skills.

---

## 1. Lesson Recap

- Rust values have types. A type tells Rust what kind of value something is.
- `255` and `255.0` are different. One is a whole number, the other is a decimal number.
- Variables are created with `let`.
- Variables are immutable by default. Use `mut` when the value should change.
- Rust does not automatically mix types in math. Convert with `as` when needed.
- `char` is one character. `&str` is text.
- Tuples group mixed types. Arrays group one type.
- Slices let you borrow part of an array.
- Compiler errors are not random. They are Rust telling you what rule you broke.

---

## 2. Terms To Know

| Term | What it means | When you would use it | Why it matters |
|---|---|---|---|
| `let` | Creates a new variable | When storing a value under a name | Gives values a name so you can use them later |
| Variable | A named value | `let age = 25;` | Programs need names for stored data |
| Immutable | Cannot change after being set | Default Rust variable behavior | Prevents accidental changes |
| `mut` | Allows a variable to change | `let mut score = 100;` | Makes change intentional |
| Unit type `()` | Rust's empty value | When a function/value returns nothing meaningful | Teaches that "nothing" is still a type in Rust |
| Integer | Whole number | Counts, balances, indexes | Exact and fast |
| Signed integer `i` | Integer that can be negative | Temperatures, gains/losses | Allows values below zero |
| Unsigned integer `u` | Integer that cannot be negative | Balances, counts, sizes | Gives more positive range |
| Floating point `f` | Decimal number | Measurements, percentages | Handles values with decimals |
| `as` | Converts one type to another | `x as u8` | Lets Rust do operations after types match |
| `bool` | `true` or `false` | Status checks | Powers yes/no logic |
| `char` | One character | `'A'`, `'🔥'` | Single symbols are not strings |
| `&str` | Text / string slice | `"Hello"` | Stores words, names, labels |
| Tuple | Group of mixed values | `("Alice", 25, true)` | Holds related values of different types |
| Array | Fixed list of one type | `[10, 20, 30]` | Holds repeated similar values |
| Slice | Borrowed part of an array | `&scores[1..4]` | Looks at part of a list without copying it |
| `println!` | Prints a line to the terminal | Debugging or showing output | Lets you see what your code did |
| `{:?}` | Debug print formatting | Printing arrays/tuples | Helps print values `{}` cannot print |

---

## 3. Big Idea

Rust makes you be specific.

It wants to know:

- What kind of value this is
- Whether it can change
- Whether types match before doing math
- Whether a group holds one type or many types

**Memory hook:** Rust does not guess. It asks for clear rules before the program runs.

---

## 4. Key Concepts

| Concept | Plain-English explanation | Example | Remember |
|---|---|---|---|
| `let` | Create a named value | `let age = 25;` | Use `let` only when creating a variable |
| `mut` | Allow a value to change | `let mut score = 100;` | No `mut`, no change |
| Integer vs float | Whole number vs decimal number | `255` vs `255.0` | The `.0` changes the type |
| Type conversion | Turn one type into another | `x as u8` | Math needs matching types |
| Boolean | Stores true/false | `let is_paid = false;` | Good for status |
| `char` vs `&str` | One symbol vs text | `'A'` vs `"A"` | Single quotes vs double quotes |
| Tuple vs array | Mixed group vs same-type list | `("Alice", 25)` vs `[10, 20]` | Tuple mixes, array matches |
| Slice | A borrowed window into an array | `&ages[1..4]` | Start included, end excluded |

---

## 5. How To Choose

| If you need... | Use... | Why |
|---|---|---|
| A whole number that can go negative | `i8`, `i16`, `i32`, `i64`, `i128` | `i` means signed |
| A whole number that cannot go negative | `u8`, `u16`, `u32`, `u64`, `u128` | `u` means unsigned |
| A decimal number | `f32` or `f64` | Floats support decimals |
| True or false | `bool` | Clear yes/no state |
| One symbol | `char` | Holds one Unicode character |
| Text | `&str` | Holds words or labels |
| Mixed values together | Tuple | Each item can be a different type |
| A fixed list of same-type values | Array | Every item has the same type and fixed length |
| Part of an array | Slice | Borrows a range from an array |
| A value that changes | `let mut` | Rust requires change to be explicit |

---

## 6. Common Confusions

| Confusion | Clear answer | Quick example |
|---|---|---|
| Why does `.0` matter? | `255` is an integer. `255.0` is a float. | `let x: f32 = 255.0;` |
| When do I use `let`? | Only when creating a new variable. | `let score = 100;` |
| When do I not use `let`? | When printing, changing, or reusing an existing variable. | `println!("{}", score);` |
| Why use `mut`? | Rust locks variables by default. `mut` allows change. | `let mut score = 100; score = 50;` |
| Why can't arrays mix types? | Arrays are fixed lists of one type. | `[10, 20, 30]` works; `[10, "Bob"]` does not |
| What is a tuple? | A grouped set of values that can have different types. | `("Alice", 500)` |
| What is `{:?}`? | Debug print mode for values like arrays and tuples. | `println!("{:?}", scores);` |
| What is a slice? | A borrowed part of an array. | `&ages[1..4]` |
| Why does Rust care so much? | It catches type mistakes before the program runs. | `x as u8 - 5` after conversion |

---

## 7. Beginner Traps

| Trap | What goes wrong | How to avoid it |
|---|---|---|
| Treating `255` and `255.0` as the same | Rust sees different types | Use float syntax when you need decimals |
| Forgetting `mut` | Reassignment fails | Add `mut` when the value should change |
| Using `'Hello'` | `char` can only hold one character | Use `"Hello"` for text |
| Mixing array types | Array type becomes invalid | Use a tuple for mixed values |
| Forgetting array length | Fixed-size array rejects extra items | Match the declared length |
| Expecting automatic conversion | Math fails with mismatched types | Convert with `as` |
| Misreading slice ranges | End index is excluded | `1..4` means 1, 2, 3 |
| Printing arrays with `{}` | Rust cannot display them that way | Use `{:?}` |

---

## 8. Compiler Errors As Clues

| Error or warning | What it means | What to check |
|---|---|---|
| `expected '()', found integer` | You said the value should be empty, but gave a number | Check the declared type |
| `cannot assign twice to immutable variable` | You tried to change a locked value | Add `mut` if it should change |
| `mismatched types` | Rust expected one type but found another | Check integer vs float, char vs string, etc. |
| `cannot apply unary operator '-' to type 'u8'` | You tried to make an unsigned number negative | Use a signed integer |
| `the trait Display is not implemented` | `{}` cannot print this value | Try `{:?}` debug print |
| `unused variable` | You created a variable but never used it | Print it, use it, or remove it |

---

## 9. Practice

### Practice 1 — Fix The Type

**Prompt:** What is wrong?

```rust
let x: f32 = 255.0;
let y: u8 = x - 5;
```

**Check:**

```rust
let x: f32 = 255.0;
let y: u8 = x as u8 - 5;
```

Rust needed `x` converted before subtracting.

### Practice 2 — Make It Mutable

**Prompt:** What is wrong?

```rust
let score = 100;
score = 50;
```

**Check:**

```rust
let mut score = 100;
score = 50;
```

### Practice 3 — Tuple Or Array?

**Prompt:** Which should you use?

- Name + age + online status
- List of test scores

**Check:**

```rust
let user = ("Alice", 25, true);
let scores = [90, 85, 100];
```

### Practice 4 — Slice The Array

**Prompt:** Print only `20`, `30`, and `40`.

```rust
let scores: [u8; 5] = [10, 20, 30, 40, 50];
```

**Check:**

```rust
let middle = &scores[1..4];
println!("{:?}", middle);
```

---

## 10. Tiny Drills

Short repetitions. These should take 1-3 minutes each.

- Say the type: `let amount: u64 = 5000;`
- Say the type: `let is_paid: bool = false;`
- Say the type: `let payer: [u8; 32] = [0; 32];`
- Explain why this works: `let grade: char = 'A';`
- Explain why this works: `let name: &str = "Alice";`
- Change this safely: `let mut health = 100; health = 50;`
- Print this tuple: `let user = ("Alice", 25);`

---

## 11. Active Recall

Answer without looking:

1. What does `let` do?
2. What does `mut` do?
3. Why are `255` and `255.0` different?
4. What does `as` do?
5. What is the difference between `char` and `&str`?
6. What is the difference between a tuple and an array?
7. Why do arrays have a fixed length?
8. What does a slice do?
9. What does `{:?}` do?
10. Why does Rust care so much about types?

---

## 12. Relevance To Solana & Blockchain

| Lesson idea | Where it appears in Solana/blockchain | Why it matters |
|---|---|---|
| `u64` | Token amounts and lamports | Balances cannot be negative |
| `bool` | Status flags like paid/verified/active | Programs need clear yes/no state |
| `[u8; 32]` | Public keys or fixed-size address-like data | Blockchain identifiers are fixed-size data |
| `mut` | Writable account state | State changes must be intentional |
| Types | Account fields and instruction data | Wrong types can break financial logic |
| Arrays/slices | Fixed byte data and borrowed data ranges | Useful when handling low-level data |

**Memory hook:** Blockchain code handles money, so types are guardrails.

---

## 13. Relevance To AI Agents

| Lesson idea | Where it appears in AI agents | Why it matters |
|---|---|---|
| `bool` | Task done, tool allowed, user verified | Agents need clear yes/no decisions |
| `u64` | Credits, payments, rate limits | Agent systems often track balances or usage |
| `&str` | Prompts, tool names, labels | Agents pass text everywhere |
| `mut` | Changing state | Agent memory or counters change over time |
| Tuples/arrays | Grouped action data or lists | Agents need structured data |
| Type strictness | Tool inputs and outputs | Prevents messy handoffs between tools |

**Memory hook:** An agent is safer when its state is clear and changed on purpose.

---

## 14. Transcript Coverage Check

| Transcript topic | Covered? | Where |
|---|---|---|
| Unit type `()` | Yes | Terms, compiler errors |
| Signed vs unsigned integers | Yes | Terms, how to choose |
| Integer sizes and bits | Yes | Terms, how to choose |
| Floating point values | Yes | Terms, key concepts |
| Type coercion with `as` | Yes | Key concepts, practice |
| Booleans | Yes | Terms, Solana/agents |
| `char` and Unicode/emojis | Yes | Terms, traps |
| `&str` string pointers | Yes | Terms, key concepts |
| Mutability | Yes | Terms, confusions, practice |
| Tuples | Yes | Terms, practice |
| Arrays | Yes | Terms, traps, practice |
| `println!` | Yes | Terms |
| `{:?}` debug printing | Yes | Confusions, errors |
| Slices | Yes | Terms, active recall |
| Inclusive/exclusive ranges | Yes | Beginner traps |
| Terminal workflow | Lightly | Q&A source, not central to lesson |

If a topic was in the transcript but not in the Q&A, it is still included if it matters for understanding the lesson.

---

## 15. Final Study Checklist

- [ ] I know the main idea
- [ ] I know the key terms
- [ ] I can choose the right Rust type
- [ ] I understand the common confusions
- [ ] I can avoid the beginner traps
- [ ] I can read the compiler errors as clues
- [ ] I completed the practice
- [ ] I can explain the Solana/blockchain relevance
- [ ] I can explain the AI agent relevance

