# Buddy Tech — Pipeline

> How content moves from a raw source to study-ready lesson pages or published content.

**Rule: transcript is the primary source. Q&A supplements it but never replaces it. No pages without a transcript.**

---

## Three Output Tracks

Every piece of content that comes in can go to one or more tracks:

| Track | What it produces | When to use it |
|---|---|---|
| **Study track** | Lesson pages on GitHub | Teaching and learning the material |
| **Content track** | Video scripts, social posts, articles | Publishing or sharing the material |
| **Apply track** | Recommendations doc → project decisions | AI-track content that can improve how this project is built |

You tell Claude which track when you drop the content, or ask for multiple.

**Apply track runs automatically on all AI-track transcripts.** You do not need to ask for it.

---

## Apply Track — How It Works

When a transcript comes in on the AI track:

1. Study track runs first — lesson pages built and pushed as normal
2. Claude reads the completed lesson + current project state (ARCHITECTURE.md, PIPELINE.md, PRD)
3. Claude produces an Apply Note answering: "what from this can we use in buddy-tech or other projects?"
4. Apply Note saved to `docs/applied/YYYY-MM-DD-topic.md` using `templates/APPLY-TEMPLATE.md`
5. You review it — mark each recommendation as: apply now, apply later, or not applicable
6. Approved items get added to the next session's build plan or folded into the PRD

---

## Step 1 — Identify What You Have

Before anything is generated, Claude needs to know three things:

| Question | Why it matters |
|---|---|
| What is the source? | Transcript file, Q&A doc, or both |
| What course or topic does it belong to? | Determines the folder, inventory, and page set |
| What type of content is it? | Determines how many pages to generate (see Content Types below) |

**You tell Claude when you drop the transcript.** If you are unsure which lesson it belongs to, Claude reads the transcript and the existing lesson folders and suggests a fit.

---

## Content Types → Page Sets

| Type | Example | Pages generated | Output repo |
|---|---|---|---|
| **Rust School lesson** | Rust School session recording | Overview, Lesson Recap, Study Guide, Homework (4 pages) | `rust-journey` |
| **Topic lesson** | Rust for Solana YouTube video | Overview, Synthesis, Lesson, Study Guide, Exercise (5 pages — no homework) | `buddy-tech` |
| **Reference / tool** | AI tool overview, concept explainer | Synthesis + Study Guide only | `buddy-tech` |

**Rust Practice.md** is a shared terminal reference doc. It is not regenerated per session.

---

## Folder Structure

```
pipeline/
├── transcripts/
│   ├── rust-school/
│   │   ├── raw/                        ← paste raw RTF or txt here
│   │   ├── cleaned/                    ← cleaned txt, ready for page generation
│   │   └── Sessions Inventory.txt      ← one entry per session
│   ├── rust-for-solana/
│   │   ├── raw/                        ← yt-dlp txt or manual drop
│   │   ├── cleaned/                    ← lightly cleaned if needed
│   │   └── Sources Inventory.txt       ← one entry per source
│   └── ai/
│       ├── raw/
│       ├── cleaned/
│       └── Sources Inventory.txt
├── qa/
│   └── [course]-[lesson]-qa.txt        ← post-video ChatGPT Q&A doc (optional)
└── roster.md                           ← all sources across all topics: link → lesson → status
```

**File naming:**
- Rust School cleaned: `lesson-N-kebab-title.txt` (e.g. `lesson-6-traits.txt`)
- Open topics cleaned: `lesson-N-kebab-title.txt` (e.g. `lesson-2-solana-accounts.txt`)
- Q&A files: `rust-school-session-6-qa.txt` or `rust-for-solana-lesson-2-qa.txt`

---

## Transcript Cleaning Rules

**Rust School (class recordings) — always clean:**

| Remove | Keep |
|---|---|
| Waiting room chatter before class starts | All course explanations and code walkthroughs |
| Audio checks ("can you hear me?") | Student questions, even casual ones |
| Sign-offs and end-of-class small talk | Homework and exercise instructions |
| Off-topic side conversations | Analogies the instructor used |
| | Any links or resources mentioned |

**YouTube / open topics — usually skip cleaning.** Auto-captions are mostly clean. Only clean if there are duplicate lines from VTT conversion or the transcript is hard to follow.

---

## User Flow — Study Track

### Mode 1: Rust School (course lesson)

```
You drop transcript file into pipeline/transcripts/rust-school/raw/
        ↓
Tell Claude: "Session N transcript is ready"
        ↓
Claude cleans it → saves to cleaned/lesson-N-title.txt
        ↓
Claude updates Sessions Inventory.txt
        ↓
Claude generates 4 pages in rust-journey/rust-school/
  → lessons/session-N/01-overview.md       (OVERVIEW-TEMPLATE.md)
  → lessons/session-N/02-lesson-recap.md   (LESSON-RECAP-TEMPLATE.md)
  → lessons/session-N/03-study-guide.md    (RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md)
  → homework/session-N/homework.md         (HOMEWORK-TEMPLATE.md)
        ↓
Claude commits + pushes to rust-journey
```

### Mode 2: Open topic — new lesson (Rust for Solana, AI, other)

```
You drop transcript file into pipeline/transcripts/[topic]/raw/
        ↓
Tell Claude: topic + any context ("Solana accounts video — not sure which lesson")
        ↓
Claude reads transcript + existing lesson folders
        ↓
Claude suggests: "New lesson — Lesson 4: Solana Account Model"
        ↓
You confirm or redirect
        ↓
Claude cleans if needed → saves to cleaned/
        ↓
Claude updates Sources Inventory + roster.md
        ↓
Q&A doc available? → YES → drop into pipeline/qa/
                  → NO  → skip
        ↓
Claude generates pages based on content type:
  - Topic lesson → 6 pages (homework is Claude-designed)
  - Reference/tool → synthesis + study guide only
        ↓
Claude commits + pushes to GitHub
```

### Mode 3: Open topic — adds to existing lesson

```
You drop transcript file
        ↓
Tell Claude: "This fits Lesson 2" (or Claude suggests after reading)
        ↓
Claude reads existing lesson-2 pages
        ↓
Claude identifies what the new source adds that isn't already covered
        ↓
Claude updates synthesis and study guide in place
        ↓
Claude updates Sources Inventory + roster.md
        ↓
Claude commits + pushes to GitHub
```

---

## User Flow — Content Track

Use this when you want to turn existing lesson content into a video script, social post, or article.

```
Tell Claude: "Make a YouTube script from Session 3 synthesis"
             "Turn Lesson 1 study guide into an Instagram post"
             "Write an article from the Rust for Solana Lesson 2 lesson page"
        ↓
Claude reads the specified source pages
        ↓
Claude generates the content using the relevant template
(see docs/DOC-INVENTORY.md for template locations)
        ↓
Claude saves output to content/[format]/[title].md
        ↓
Claude commits + pushes
```

**Available formats:** YouTube script, Instagram post, article. Templates are in `templates/`.

---

## Templates

Before generating any pages, Claude checks `docs/DOC-INVENTORY.md` for the canonical template for each page type. Do not generate pages from memory — always use the current template.

| Page | Template | Used for |
|---|---|---|
| Overview | `templates/OVERVIEW-TEMPLATE.md` | All courses |
| Lesson Recap | `templates/LESSON-RECAP-TEMPLATE.md` | Rust School only |
| Study Guide | `templates/RUST-SCHOOL-STUDY-GUIDE-TEMPLATE.md` | Rust School only |
| Study Guide | `templates/STUDY-GUIDE-TEMPLATE.md` | rust-for-solana + AI subjects (12 sections) |
| Homework | `templates/HOMEWORK-TEMPLATE.md` | Rust School only |
| Synthesis | `pipeline/SYNTHESIS-TEMPLATE.md` | rust-for-solana + AI subjects |
| Lesson | `templates/PRACTITIONER-LESSON-TEMPLATE.md` | rust-for-solana + AI subjects |
| Exercise | `templates/EXERCISE-TEMPLATE.md` | rust-for-solana + AI subjects |
| YouTube script | `templates/youtube-script.md` | Content track |
| Instagram | `templates/instagram.md` | Content track |
| Article | `templates/article.md` | Content track |

See `templates/EDUCATION-TEMPLATE-GUIDE.md` for the full guide on which template to use and when.

---

## Inventory Entry Format

Each session or source gets one entry in the relevant inventory file. Follow the format already established in `pipeline/transcripts/rust-school/Sessions Inventory.txt`.

Minimum fields per entry:
- Title
- Overview (2–3 sentences)
- Topics Covered
- Key Concepts
- Homework (if applicable)
- Exercises (if applicable)
- Key Takeaways
- Relevant Links (recording URL)
- Cleaned Transcript path
- Notes

---

## Writing Standard

All generated pages must follow the project writing standard:

- **Reading level:** 10th grade — plain English, define every term before using it
- **Tone:** smart friend explaining over coffee, never academic
- **Source priority:** transcript first, Q&A supplements only
- **No content without a transcript**
