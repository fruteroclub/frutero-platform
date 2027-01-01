-- Builder registrations from /registro, until the platform API takes them (ADR 0007).
CREATE TABLE registrations (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  project TEXT NOT NULL,
  link TEXT,
  country TEXT NOT NULL
);
