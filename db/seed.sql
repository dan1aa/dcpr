INSERT INTO categories (name) VALUES ('Sneakers'), ('T-Shirts'), ('Backpacks')
ON CONFLICT (name) DO NOTHING;

INSERT INTO products (category_id, name, description, price_cents, stock)
SELECT c.id, v.name, v.description, v.price_cents, v.stock
FROM (VALUES
  ('Sneakers',  'Runner Pro',     'Lightweight running shoes', 249900, 12),
  ('Sneakers',  'Street Low',     'Everyday casual sneakers',  189900, 0),
  ('T-Shirts',  'Basic Tee',      'Cotton t-shirt',             49900, 40),
  ('T-Shirts',  'Logo Tee',       'Printed graphic t-shirt',    69900, 25),
  ('Backpacks', 'City Pack 20L',  'Everyday city backpack',    129900, 8),
  ('Backpacks', 'Trail Pack 35L', 'Hiking backpack',           219900, 3)
) AS v(category, name, description, price_cents, stock)
JOIN categories c ON c.name = v.category
ON CONFLICT (category_id, name) DO NOTHING;
