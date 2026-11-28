CREATE TABLE IF NOT EXISTS candidates (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  father_name TEXT,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  city TEXT NOT NULL,
  trade TEXT NOT NULL,
  experience TEXT,
  preferred_country TEXT,
  passport_status TEXT,
  trade_test TEXT,
  education TEXT,
  notes TEXT,
  source TEXT,
  job_title TEXT,
  file_name TEXT,
  file_type TEXT,
  file_size INTEGER,
  file_key TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_candidates_created ON candidates(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_candidates_trade ON candidates(trade);
CREATE INDEX IF NOT EXISTS idx_candidates_country ON candidates(preferred_country);
