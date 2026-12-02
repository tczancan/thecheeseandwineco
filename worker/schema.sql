CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  source TEXT,
  consent_at TEXT NOT NULL,
  country TEXT,
  unsubscribed_at TEXT,
  synced_at TEXT
);

CREATE TABLE IF NOT EXISTS votes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  vote TEXT NOT NULL CHECK (vote IN ('love', 'fine', 'swap')),
  voter TEXT NOT NULL,
  country TEXT,
  created_at TEXT NOT NULL,
  UNIQUE (slug, voter)
);

CREATE INDEX IF NOT EXISTS votes_slug ON votes (slug);

CREATE TABLE IF NOT EXISTS board_sends (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  voter TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS board_sends_time ON board_sends (created_at);
