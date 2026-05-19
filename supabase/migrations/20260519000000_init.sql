-- Buddy Tech — initial schema
-- Two tables: sources (intake + transcripts) and content (generated output)

CREATE TABLE sources (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  url              TEXT NOT NULL,
  title            TEXT,
  type             TEXT,                        -- YouTube Video, Article, PDF, X Post
  course           TEXT,                        -- Rust + Solana, AI Tooling
  lesson           TEXT,                        -- Lesson 1-16, General
  what_is_it       TEXT,
  content_tags     TEXT[],                      -- Lesson Plan, Explainer, Exercise, Term Library
  notes            TEXT,
  transcript       TEXT,                        -- Hermes writes raw transcript here
  transcript_status TEXT DEFAULT 'Not Pulled',  -- Not Pulled, Pulled, Failed
  added_at         TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE content (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  source_id    UUID REFERENCES sources(id) ON DELETE CASCADE,
  content_type TEXT,                            -- summary, script, lesson_notes
  course       TEXT,
  lesson       TEXT,
  body         TEXT,                            -- the generated text
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
