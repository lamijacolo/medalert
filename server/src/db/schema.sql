CREATE TABLE IF NOT EXISTS users (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          VARCHAR(80)  NOT NULL,
  email         VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role          VARCHAR(10)  NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS medicines (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       INTEGER      NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  name          VARCHAR(120) NOT NULL,
  category      VARCHAR(60),
  expiry_date   DATE         NOT NULL,
  quantity      INTEGER      CHECK (quantity >= 0),
  storage_notes VARCHAR(500),
  user_notes    VARCHAR(500),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS medicines_user_expiry ON medicines (user_id, expiry_date);

-- The UNIQUE rule means a medicine can have at most one reminder of each type.
CREATE TABLE IF NOT EXISTS notifications (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     INTEGER      NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  medicine_id INTEGER      REFERENCES medicines (id) ON DELETE CASCADE,
  type        VARCHAR(20)  NOT NULL CHECK (type IN ('EXPIRING_SOON', 'EXPIRED')),
  message     VARCHAR(300) NOT NULL,
  read_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
  UNIQUE (medicine_id, type)
);
CREATE INDEX IF NOT EXISTS notifications_user ON notifications (user_id);

CREATE TABLE IF NOT EXISTS categories (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        VARCHAR(60) NOT NULL UNIQUE,
  description VARCHAR(300)
);

-- published_at is NULL while an article is a draft.
CREATE TABLE IF NOT EXISTS articles (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id    INTEGER      REFERENCES users (id) ON DELETE SET NULL,
  category_id  INTEGER      NOT NULL REFERENCES categories (id),
  title        VARCHAR(160) NOT NULL,
  summary      VARCHAR(300) NOT NULL,
  content      TEXT         NOT NULL,
  source_name  VARCHAR(160),
  source_url   VARCHAR(500),
  published_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS articles_category ON articles (category_id);

-- Login sessions. The browser only has the sid, inside a cookie.
CREATE TABLE IF NOT EXISTS sessions (
  sid        VARCHAR(128) PRIMARY KEY,
  data       TEXT         NOT NULL,
  expires_at TIMESTAMPTZ  NOT NULL
);
