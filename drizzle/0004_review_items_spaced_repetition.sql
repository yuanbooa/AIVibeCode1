CREATE TABLE review_items (
  ref_kind TEXT NOT NULL,
  ref_id TEXT NOT NULL,
  stage INTEGER NOT NULL DEFAULT 0,
  due_at INTEGER NOT NULL,
  last_result TEXT NOT NULL DEFAULT 'again',
  reviews INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (ref_kind, ref_id)
);
