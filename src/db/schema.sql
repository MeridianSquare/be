-- Investor onboarding table (PII — encrypt at rest in production via RDS/TDE or pgcrypto)
CREATE TABLE IF NOT EXISTS investors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(200) NOT NULL,
  email VARCHAR(320) NOT NULL,
  date_of_birth DATE NOT NULL,
  country VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT investors_email_unique UNIQUE (email),
  CONSTRAINT investors_dob_valid CHECK (date_of_birth <= CURRENT_DATE)
);

CREATE INDEX IF NOT EXISTS idx_investors_email ON investors (email);
CREATE INDEX IF NOT EXISTS idx_investors_created_at ON investors (created_at DESC);
