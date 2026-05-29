# Study Guide — [Lesson/Session Number]: [Title]

> Use this after watching the lesson, reading the synthesis, and asking follow-up questions.
> Goal: remember the lesson, understand confusing parts, and practice the core skills.

<!--
LLM POPULATION INSTRUCTIONS

Purpose:
Create a study-back guide for a beginner student. This is not a personal journal and not a long essay. It should help the student remember the lesson, understand confusing parts, and practice.

Required inputs:
1. Transcript or raw lesson source.
2. Synthesis doc.
3. Optional post-session Q&A recap.

Before writing:
- Ask whether a separate post-session Q&A recap exists.
- If it exists, use it to identify the student's actual confusions and explanations that clicked.
- If it does not exist, use in-class Q&A from the transcript plus the synthesis.
- Scan the full transcript/source for topics that did not appear in the Q&A. Include important missed topics in the guide.

Writing style:
- Prefer tables and bullets over long paragraphs.
- Keep explanations short and concrete.
- Use beginner language.
- Do not over-personalize. Write for a student, not about the student's feelings.
- Include code only when it helps the student remember or practice.
- Use exact Rust syntax when possible.

Output rules:
- Lesson Recap: 5-8 bullets or 2-3 short paragraphs.
- Terms To Know: include every important term from the transcript/synthesis.
- Common Confusions: prioritize actual Q&A questions when available.
- Practice: include fix-it, choose-the-right-tool, and explain-the-output exercises.
- Transcript Coverage Check: verify every important transcript topic is represented somewhere.
- Solana & Blockchain and AI Agents sections are always required.
-->

---

## 0. Inputs Check

Before creating this study guide, answer:

**Did the student do a separate Q&A with ChatGPT after the lesson?**

- **Yes:** use the separate Q&A recap document as a source for `Common Confusions`, `Beginner Traps`, `Practice`, and `Active Recall`.
- **No:** use the transcript's in-class questions, student questions, instructor answers, and synthesis notes as the Q&A source.

Required sources:

| Source | Required? | Use for |
|---|---|---|
| Transcript | Yes | Full lesson coverage |
| Synthesis | Yes | Structured lesson concepts and examples |
| Separate post-session Q&A recap | Optional | Student confusions and explanations that clicked |

Do not assume a separate Q&A file exists. Ask first.

---

## 1. Lesson Recap

[Short recap. 5-8 bullets or 2-3 short paragraphs.]

Cover:

- What the lesson taught
- The main idea
- What the student should remember
- Why it matters for later lessons

LLM guidance:

- Do not summarize the video timeline.
- Summarize what the student needs to remember.
- Include topics from the transcript even if the student did not ask about them.

---

## 2. Terms To Know

| Term | What it means | When you would use it | Why it matters |
|---|---|---|---|
| `[term]` | [plain-English meaning] | [use case] | [reason] |
| `[term]` | [plain-English meaning] | [use case] | [reason] |
| `[term]` | [plain-English meaning] | [use case] | [reason] |

Keep definitions short. This section is for fast review.

LLM guidance:

- Include syntax words, types, operators, and workflow terms if they matter.
- For Rust, examples include `let`, `mut`, `as`, `bool`, `char`, `&str`, tuple, array, slice, `println!`, and `{:?}`.
- Do not skip a transcript term just because it was not in the Q&A recap.

---

## 3. Big Idea

[One short explanation of the lesson's main point.]

**Memory hook:** [One sentence the student can remember.]

---

## 4. Key Concepts

| Concept | Plain-English explanation | Example | Remember |
|---|---|---|---|
| `[concept]` | [explanation] | `[small code/example]` | [memory hook] |
| `[concept]` | [explanation] | `[small code/example]` | [memory hook] |
| `[concept]` | [explanation] | `[small code/example]` | [memory hook] |

Use this section for the concepts the student must understand before moving on.

LLM guidance:

- Combine related concepts when it improves studying. Example: `char` vs `&str`, tuple vs array, integer vs float.
- Keep each row short.
- Put longer explanations in Common Confusions or Practice instead.

---

## 5. How To Choose

| If you need... | Use... | Why |
|---|---|---|
| [need] | [term/type/tool] | [reason] |
| [need] | [term/type/tool] | [reason] |
| [need] | [term/type/tool] | [reason] |

This section should help the student make decisions, not just memorize words.

LLM guidance:

- Make this practical.
- Use "If you need..." language.
- Include the most common decision points from the lesson.

---

## 6. Common Confusions

| Confusion | Clear answer | Quick example |
|---|---|---|
| [student confusion] | [short answer] | `[example]` |
| [student confusion] | [short answer] | `[example]` |
| [student confusion] | [short answer] | `[example]` |

Use the post-session Q&A recap here when it exists. If there is no separate Q&A recap, pull confusions from the class transcript and synthesis.

LLM guidance:

- Use the student's actual questions when available.
- Rewrite messy questions into clear headings.
- Give short, direct answers.
- Add quick examples only where useful.

---

## 7. Beginner Traps

| Trap | What goes wrong | How to avoid it |
|---|---|---|
| [trap] | [problem] | [fix] |
| [trap] | [problem] | [fix] |
| [trap] | [problem] | [fix] |

---

## 8. Compiler Errors As Clues

| Error or warning | What it means | What to check |
|---|---|---|
| `[error text]` | [plain-English meaning] | [fix direction] |
| `[error text]` | [plain-English meaning] | [fix direction] |
| `[error text]` | [plain-English meaning] | [fix direction] |

Rust errors are study material. Translate them into normal language.

LLM guidance:

- Pull real errors from the transcript/synthesis when available.
- Include likely beginner errors only if they directly match the lesson.
- Keep "What to check" action-oriented.

---

## 9. Practice

### Practice 1 — [Name]

**Prompt:** [What should the student do?]

```rust
// starter code
```

**Check:** [Expected answer/output.]

### Practice 2 — [Name]

**Prompt:** [What should the student do?]

```rust
// starter code
```

**Check:** [Expected answer/output.]

### Practice 3 — [Name]

**Prompt:** [What should the student do?]

**Check:** [Expected answer/output.]

LLM guidance:

- Include at least three practice items.
- Use one "fix the code" drill.
- Use one "choose the right tool/type" drill.
- Use one "predict/explain the output" drill when possible.
- Keep practices small enough to finish in a few minutes.

---

## 10. Tiny Drills

Short repetitions. These should take 1-3 minutes each.

- [Drill]
- [Drill]
- [Drill]
- [Drill]

LLM guidance:

- Tiny drills should be fast repetitions, not homework.
- Good formats: "name the type", "can this change?", "same or different?", "what prints?"

---

## 11. Active Recall

Answer without looking:

1. [Question]
2. [Question]
3. [Question]
4. [Question]
5. [Question]

---

## 12. Relevance To Solana & Blockchain

| Lesson idea | Where it appears in Solana/blockchain | Why it matters |
|---|---|---|
| [idea] | [Solana/blockchain use] | [reason] |
| [idea] | [Solana/blockchain use] | [reason] |
| [idea] | [Solana/blockchain use] | [reason] |

**Memory hook:** [One sentence.]

LLM guidance:

- Keep this grounded and beginner-friendly.
- Do not overclaim.
- Prefer concrete links: token amounts, account state, public keys, instruction data, validation, balances.

---

## 13. Relevance To AI Agents

| Lesson idea | Where it appears in AI agents | Why it matters |
|---|---|---|
| [idea] | [agent use] | [reason] |
| [idea] | [agent use] | [reason] |
| [idea] | [agent use] | [reason] |

**Memory hook:** [One sentence.]

LLM guidance:

- Connect to the user's AI agent project.
- Prefer concrete links: tool calls, agent state, memory, task status, credits/payments, structured inputs/outputs.

---

## 14. Transcript Coverage Check

Use this to make sure the study guide did not miss anything important from the transcript.

| Transcript topic | Covered? | Where |
|---|---|---|
| [topic] | [Yes/No] | [section] |
| [topic] | [Yes/No] | [section] |
| [topic] | [Yes/No] | [section] |

If a topic was in the transcript but not in the student's Q&A, still include it if it is important for understanding the lesson.

LLM guidance:

- This is a self-check before finalizing.
- List the main transcript topics and where they appear.
- If any important topic is "No", add it to the appropriate section before finishing.

---

## 15. Final Study Checklist

- [ ] I know the main idea
- [ ] I know the key terms
- [ ] I can choose the right tool/type
- [ ] I understand the common confusions
- [ ] I can avoid the beginner traps
- [ ] I completed the practice
- [ ] I can explain the Solana/blockchain relevance
- [ ] I can explain the AI agent relevance
