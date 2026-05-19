---
name: youtube-transcript
description: Downloads transcripts from YouTube videos using yt-dlp. Use when given a YouTube URL to extract text for lesson source material.
source: https://github.com/michalparkola/tapestry-skills/blob/main/youtube-transcript/SKILL.md
best-tool: Hermes / Codex
token-cost: very-low
project-use: Pull source video transcripts for Phase 1 and Phase 2 lesson generation
---

# YouTube Transcript Downloader

## When to Use
Activate when given a YouTube URL and asked to extract transcript, captions, or subtitles for use as lesson source material.

## Tools Required
- `yt-dlp` — primary extraction tool (install via Homebrew: `brew install yt-dlp`)
- `Whisper` — fallback audio transcription (optional, OpenAI model)
- Bash, Read, Write

## Workflow

Follow this priority order — do not skip steps:

1. **Check yt-dlp is installed**
   ```bash
   which yt-dlp || brew install yt-dlp
   ```

2. **List available subtitles**
   ```bash
   yt-dlp --list-subs [URL]
   ```

3. **Download manual subtitles first** (human-created, most accurate)
   ```bash
   yt-dlp --write-sub --skip-download --sub-lang en [URL]
   ```

4. **Fallback: auto-generated subtitles**
   ```bash
   yt-dlp --write-auto-sub --skip-download --sub-lang en [URL]
   ```

5. **Last resort: Whisper transcription**
   - Requires user confirmation before downloading audio
   - Disclose file size before proceeding
   ```bash
   yt-dlp -x --audio-format mp3 [URL]
   whisper audio.mp3 --model base
   ```

6. **Post-process VTT to clean text**
   - Convert WebVTT format to readable plain text
   - Remove duplicate lines from auto-generated captions
   - Save as `.txt` file named after the video title

## Output Format
Save transcript as: `[video-title]-transcript.txt` in the lesson's source folder.

## Project Integration
Feed extracted transcript text to Claude for lesson generation. Do not ask Claude to read the raw VTT file — always clean it first.
