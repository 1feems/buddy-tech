---
name: pdf
description: Read, extract, merge, split, and process PDF files. Use immediately for reading Building Bitcoin in Rust.pdf (Phase 1 supplement).
source: https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md
best-tool: Hermes / Codex
token-cost: very-low
project-use: Extract text from Building Bitcoin in Rust.pdf for Phase 1 lesson source material
---

# PDF Skill

## When to Use
Any time a `.pdf` file needs to be read, extracted, or processed. Priority use: `rust/Building bitcoin in Rust.pdf` — Phase 1 supplement for blockchain-relevant Rust examples.

## Tools Required

Install as needed:
```bash
pip install pdfplumber pypdf reportlab pytesseract
brew install poppler  # for pdftotext, pdfimages
```

## Core Operations

### Extract Text (primary use case)
```python
import pdfplumber

with pdfplumber.open("rust/Building bitcoin in Rust.pdf") as pdf:
    for page in pdf.pages:
        print(page.extract_text())
```

### Extract with Layout Preservation
```bash
pdftotext -layout "rust/Building bitcoin in Rust.pdf" output.txt
```

### Extract Tables
```python
import pdfplumber
import pandas as pd

with pdfplumber.open("document.pdf") as pdf:
    tables = []
    for page in pdf.pages:
        page_tables = page.extract_tables()
        if page_tables:
            tables.extend(page_tables)
    df = pd.DataFrame(tables[0])
    df.to_excel("tables.xlsx", index=False)
```

### Merge PDFs
```python
from pypdf import PdfWriter, PdfReader

writer = PdfWriter()
for pdf_file in ["doc1.pdf", "doc2.pdf"]:
    for page in PdfReader(pdf_file).pages:
        writer.add_page(page)
with open("merged.pdf", "wb") as f:
    writer.write(f)
```

### OCR (scanned PDFs)
```python
from pdf2image import convert_from_path
import pytesseract

pages = convert_from_path("scanned.pdf")
text = "\n".join([pytesseract.image_to_string(page) for page in pages])
```

## Quick Reference

| Task | Tool |
|---|---|
| Extract text | pdfplumber or pdftotext |
| Extract tables | pdfplumber |
| Merge/split | pypdf or qpdf |
| OCR scanned | pytesseract + pdf2image |
| Create new PDF | reportlab |

## Project Integration
After extracting `Building bitcoin in Rust.pdf`, save output as `rust/bitcoin-rust-transcript.txt`. Feed to Claude alongside `rust.rtf` when generating Phase 1 lessons. Use blockchain examples as supplements — not as a separate track.
