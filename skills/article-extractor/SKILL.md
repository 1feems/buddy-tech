---
name: article-extractor
description: Extracts clean article content from URLs — removes ads, nav, clutter. Use for pulling Solana and Anchor documentation for Phase 2 source material.
source: https://github.com/michalparkola/tapestry-skills/blob/main/article-extractor/SKILL.md
best-tool: Hermes / Codex
token-cost: very-low
project-use: Pull Solana docs, Anchor docs, and blog posts as clean text for Phase 2 lesson generation
---

# Article Extractor

## When to Use
Given a URL to a blog post, documentation page, or tutorial — extract the clean article content, removing navigation, ads, sidebars, and clutter. Primary use: Solana and Anchor documentation for Phase 2 lessons 9–16.

## Tools Required

Install as needed (in priority order):
```bash
npm install -g @mozilla/readability  # reader — best for most pages
pip3 install trafilatura              # fallback for blogs/news
# curl is built-in                   # final fallback
```

## Workflow

1. **Check which tools are installed**
   ```bash
   which reader && which trafilatura
   ```

2. **Extract with reader (Mozilla Readability — try first)**
   ```bash
   reader [URL] > output.txt
   ```

3. **Fallback: trafilatura**
   ```bash
   trafilatura -u [URL] > output.txt
   ```

4. **Final fallback: curl + basic parsing**
   ```bash
   curl -s [URL] | python3 -c "
   import sys, re
   html = sys.stdin.read()
   text = re.sub('<[^>]+>', ' ', html)
   print(' '.join(text.split()))
   "
   ```

5. **Clean and save**
   - Extract title from content for filename
   - Remove special characters from filename
   - Keep filename under 100 characters
   - Save as `.txt`
   - Show first 10–15 lines as preview

## What Gets Removed
Navigation menus, ads, newsletter signups, related article sidebars, comment sections, social buttons, cookie notices.

## Output Format
Save as: `[article-title].txt` in the relevant lesson's source folder.

## Project Integration
Use for Phase 2 (Lessons 9–16). Target URLs:
- docs.solana.com — Solana architecture, accounts, transactions
- anchor-lang.com/docs — Anchor framework reference
- spl.solana.com — SPL tokens, USDC
Feed extracted text to Claude for lesson generation alongside OUTLINE.md and COURSE.md.
