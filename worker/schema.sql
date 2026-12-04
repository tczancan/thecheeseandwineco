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

CREATE TABLE IF NOT EXISTS suggestions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL CHECK (kind IN ('place', 'pairing', 'question', 'producer-question')),
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  url TEXT,
  why TEXT NOT NULL,
  country TEXT,
  voter TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS suggestions_time ON suggestions (created_at);

-- The Love List: positive-only recommendations. No ratings, no criticism.
-- A business is ranked by how many different readers love it. Nobody can pay to move up.
CREATE TABLE IF NOT EXISTS love_entities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL CHECK (kind IN ('wine', 'cheese', 'winery', 'cheesemaker', 'restaurant', 'shop', 'experience')),
  name TEXT NOT NULL,
  norm TEXT NOT NULL,
  town TEXT,
  region TEXT,
  country TEXT NOT NULL,
  url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'live', 'declined')),
  created_at TEXT NOT NULL,
  approved_at TEXT,
  UNIQUE (kind, norm, country)
);

CREATE TABLE IF NOT EXISTS loves (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_id INTEGER NOT NULL REFERENCES love_entities(id),
  voter TEXT NOT NULL,
  reason TEXT,
  by_name TEXT,
  reason_status TEXT NOT NULL DEFAULT 'none' CHECK (reason_status IN ('none', 'pending', 'live', 'declined')),
  country TEXT,
  created_at TEXT NOT NULL,
  UNIQUE (entity_id, voter)
);

CREATE INDEX IF NOT EXISTS loves_entity ON loves (entity_id);
CREATE INDEX IF NOT EXISTS loves_time ON loves (created_at);
