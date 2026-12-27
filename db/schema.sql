CREATE TABLE IF NOT EXISTS categories (
  id   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
  id          int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id int  NOT NULL REFERENCES categories(id),
  name        text NOT NULL,
  description text NOT NULL DEFAULT '',
  price_cents int  NOT NULL CHECK (price_cents >= 0),
  stock       int  NOT NULL DEFAULT 0 CHECK (stock >= 0),
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (category_id, name)
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products (category_id);
