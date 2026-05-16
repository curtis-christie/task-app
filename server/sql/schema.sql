CREATE EXTENSION IF NOT EXISTS "pgcrypto";

DROP TABLE IF EXISTS tasks;

CREATE TABLE
  tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    title VARCHAR(120) NOT NULL,
    description TEXT,
    is_completed BOOLEAN NOT NULL DEFAULT false,
    priority VARCHAR(20),
    due_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW (),
    CONSTRAINT tasks_title_not_blank CHECK (length (trim(title)) > 0),
    CONSTRAINT tasks_priority_allowed CHECK (
      priority IS NULL
      OR priority IN ('low', 'medium', 'high')
    )
  );