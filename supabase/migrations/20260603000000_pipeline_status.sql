-- Add pipeline_status to sources so agents can track what stage each source is at
-- Valid values: pending | transcript_ready | lesson_dev_complete | asset_dev_complete | apply_complete

ALTER TABLE sources
  ADD COLUMN pipeline_status TEXT NOT NULL DEFAULT 'pending',
  ADD COLUMN track           TEXT,         -- study | content | apply | all
  ADD COLUMN output_path     TEXT;         -- path to generated lesson folder once lesson_dev_complete

-- Update course column comment — valid values now: rust-school | rust-for-solana | ai
COMMENT ON COLUMN sources.course IS 'rust-school | rust-for-solana | ai';
COMMENT ON COLUMN sources.pipeline_status IS 'pending | transcript_ready | lesson_dev_complete | asset_dev_complete | apply_complete';
COMMENT ON COLUMN sources.track IS 'study | content | apply | all';
