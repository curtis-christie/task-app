# Database Schema: PERN Task App

Version: 1.0  
Last updated: 2026-05-11

## 1. Database Overview

The MVP database has one primary table: `tasks`.

This project intentionally starts with a small relational schema so the developer can focus on SQL fundamentals before adding users, categories, or tags.

## 2. Naming Rules

A. Tables use plural `snake_case`: `tasks`.

B. Columns use `snake_case`: `is_completed`, `created_at`.

C. API responses convert database names to `camelCase`: `isCompleted`, `createdAt`.

## 3. Extension Recommendation

Use UUIDs for task IDs if comfortable with PostgreSQL extensions.

```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
```

Alternative: use `SERIAL` or `BIGSERIAL` IDs for a simpler beginner path.

## 4. MVP Table: tasks

Recommended UUID version:

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(120) NOT NULL,
  description TEXT,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  priority VARCHAR(20),
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT tasks_title_not_blank CHECK (length(trim(title)) > 0),
  CONSTRAINT tasks_priority_allowed CHECK (
    priority IS NULL OR priority IN ('low', 'medium', 'high')
  )
);
```

Simpler integer ID version:

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT,
  is_completed BOOLEAN NOT NULL DEFAULT false,
  priority VARCHAR(20),
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT tasks_title_not_blank CHECK (length(trim(title)) > 0),
  CONSTRAINT tasks_priority_allowed CHECK (
    priority IS NULL OR priority IN ('low', 'medium', 'high')
  )
);
```

## 5. Recommended Indexes

For the MVP, indexes are not urgent because the dataset is small.

Useful future indexes:

```sql
CREATE INDEX tasks_is_completed_idx ON tasks (is_completed);
CREATE INDEX tasks_created_at_idx ON tasks (created_at DESC);
CREATE INDEX tasks_due_date_idx ON tasks (due_date);
```

Use indexes when the app starts filtering or ordering larger task sets.

## 6. Updated At Strategy

Beginner-friendly strategy:

A. Set `updated_at = NOW()` in every update query.

More advanced strategy:

A. Add a PostgreSQL trigger that automatically updates `updated_at`.

For learning Express and SQL, updating the timestamp in the query is easier to see and reason about.

## 7. Seed Data

Create a few seed tasks to verify the app before the React frontend exists.

Example rows:

```sql
INSERT INTO tasks (title, description, priority, due_date)
VALUES
  ('Create Express server', 'Set up the API entry point and health route.', 'high', '2026-05-12'),
  ('Create tasks table', 'Design the PostgreSQL table for task records.', 'high', '2026-05-13'),
  ('Build React task list', 'Fetch tasks and render them in the UI.', 'medium', '2026-05-15');
```

## 8. Query Expectations

### List Tasks

A. Return all columns needed by the API.

B. Order newest first.

C. Convert row names before sending response.

### Find Task by ID

A. Return one task or null.

B. Use a parameterized query.

### Create Task

A. Insert validated values.

B. Let the database set default values.

C. Return the created row.

### Update Task

A. Only update allowed fields.

B. Always update `updated_at`.

C. Return the updated row.

D. Return null if the task does not exist.

### Delete Task

A. Delete by ID.

B. Return the deleted ID or deleted row.

C. Return null if the task does not exist.

## 9. Security Notes

A. Never build SQL by concatenating user input.

B. Use parameterized queries for every value from a request.

C. Validate input before queries.

D. Do not send raw database error messages to the client.

E. Keep database credentials in environment variables.

## 10. Future Schema Additions

### Users

```txt
users
  id
  email
  password_hash
  created_at
  updated_at
```

Tasks would then get:

```txt
tasks.user_id -> users.id
```

### Categories

```txt
categories
  id
  name
  color
  created_at
  updated_at
```

Tasks would then get:

```txt
tasks.category_id -> categories.id
```

### Tags

```txt
tags
  id
  name

task_tags
  task_id
  tag_id
```

## 11. Database Completion Checklist

- [ ] Database exists locally.
- [ ] `tasks` table exists.
- [ ] Title cannot be null.
- [ ] Blank title is rejected by app validation and preferably database constraint.
- [ ] Priority is limited to allowed values.
- [ ] Seed rows can be inserted.
- [ ] Backend can query seeded tasks.
- [ ] Backend uses environment variables for database connection.
