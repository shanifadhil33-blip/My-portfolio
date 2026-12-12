-- Visitor reviews on the portfolio home page.
-- Run once in the Neon SQL editor, as the database owner (the app role cannot create tables).
-- New reviews are saved as 'pending'. Nothing shows publicly until Adhil approves it in /inbox.

CREATE TABLE IF NOT EXISTS reviews (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at  timestamptz NOT NULL DEFAULT now(),
  name        text NOT NULL,
  role        text,
  rating      smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body        text NOT NULL,
  status      text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
  approved_at timestamptz,
  ip_hash     text NOT NULL
);

CREATE INDEX IF NOT EXISTS reviews_status_created_idx ON reviews (status, created_at DESC);
CREATE INDEX IF NOT EXISTS reviews_ip_created_idx ON reviews (ip_hash, created_at DESC);

-- Same least privilege role the inbox already uses: it may read, add and delete reviews,
-- and change only the approval columns. It cannot edit what a visitor wrote.
GRANT SELECT, INSERT, DELETE ON reviews TO inbox_app;
GRANT UPDATE (status, approved_at) ON reviews TO inbox_app;
