-- Up Migration
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name_en TEXT NOT NULL, name_hi TEXT NOT NULL, name_gu TEXT NOT NULL,
  brand TEXT NOT NULL, category TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL, stock INT NOT NULL,
  search tsvector GENERATED ALWAYS AS (to_tsvector('simple',
    name_en || ' ' || name_hi || ' ' || name_gu || ' ' || brand)) STORED
);
CREATE INDEX ON products USING GIN (search);
CREATE INDEX ON products (category, id);
CREATE INDEX ON products (price);

-- Down Migration
DROP TABLE products;
