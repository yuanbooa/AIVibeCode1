CREATE TABLE self_assessments (
  domain INTEGER PRIMARY KEY,
  level INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE quiz_attempts (
  quiz_id TEXT PRIMARY KEY,
  chosen INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 1,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE workspace_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  fields TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE template_fills (
  template_id TEXT PRIMARY KEY,
  fill_values TEXT NOT NULL DEFAULT '{}',
  updated_at INTEGER NOT NULL
);
