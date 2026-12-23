CREATE TABLE project_checks (
  project_no INTEGER NOT NULL,
  kind TEXT NOT NULL,
  idx INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (project_no, kind, idx)
);
--> statement-breakpoint
CREATE TABLE project_notes (
  project_no INTEGER PRIMARY KEY,
  spec TEXT NOT NULL DEFAULT '',
  retro TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE domain_exams (
  domain INTEGER PRIMARY KEY,
  best_score INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  passed INTEGER NOT NULL DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE freshness_reviews (
  item_id TEXT PRIMARY KEY,
  reviewed_at INTEGER NOT NULL,
  next_due_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE user_prefs (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
