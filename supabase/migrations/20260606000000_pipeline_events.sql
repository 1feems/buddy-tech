-- Append-only event log for pipeline state changes.
-- One row per status change — never update, never delete.
-- Sandy Bhaumik recommendation: immutable versioned state.

CREATE TABLE pipeline_events (
  id          UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
  source_id   UUID         REFERENCES sources(id) ON DELETE CASCADE,
  agent       TEXT         NOT NULL,   -- watch.mjs | generate.mjs | orchestrator
  to_status   TEXT         NOT NULL,   -- the status that was set
  notes       TEXT,                    -- optional context: error message, output path, reason
  created_at  TIMESTAMPTZ  DEFAULT NOW()
);

-- Index so queries like "show me all events for source X" are fast
CREATE INDEX pipeline_events_source_id_idx ON pipeline_events (source_id);
CREATE INDEX pipeline_events_created_at_idx ON pipeline_events (created_at DESC);
