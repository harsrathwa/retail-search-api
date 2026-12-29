\echo '--- Text search ---'
EXPLAIN (ANALYZE, BUFFERS) SELECT id, name_en, brand, category, price, stock FROM products WHERE search @@ websearch_to_tsquery('simple','milk') ORDER BY id LIMIT 21;
\echo '--- Category filter ---'
EXPLAIN (ANALYZE, BUFFERS) SELECT id, name_en, brand, category, price, stock FROM products WHERE category = 'dairy' ORDER BY id LIMIT 21;
\echo '--- Price filter ---'
EXPLAIN (ANALYZE, BUFFERS) SELECT id, name_en, brand, category, price, stock FROM products WHERE price >= 100 AND price <= 200 ORDER BY id LIMIT 21;
\echo '--- Later page (cursor) ---'
EXPLAIN (ANALYZE, BUFFERS) SELECT id, name_en, brand, category, price, stock FROM products WHERE id > 100000 ORDER BY id LIMIT 21;
