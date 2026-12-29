```
--- Text search ---
                                                              QUERY PLAN                                                               
---------------------------------------------------------------------------------------------------------------------------------------
 Limit  (cost=0.29..7.10 rows=21 width=42) (actual time=0.010..0.034 rows=21 loops=1)
   Buffers: shared hit=6
   ->  Index Scan using products_pkey on products  (cost=0.29..6501.33 rows=20052 width=42) (actual time=0.009..0.031 rows=21 loops=1)
         Filter: (search @@ '''milk'''::tsquery)
         Rows Removed by Filter: 100
         Buffers: shared hit=6
 Planning:
   Buffers: shared hit=179
 Planning Time: 0.288 ms
 Execution Time: 0.054 ms
(10 rows)

--- Category filter ---
                                                              QUERY PLAN                                                               
---------------------------------------------------------------------------------------------------------------------------------------
 Limit  (cost=0.29..3.69 rows=21 width=42) (actual time=0.010..0.018 rows=21 loops=1)
   Buffers: shared hit=4
   ->  Index Scan using products_pkey on products  (cost=0.29..6501.33 rows=40232 width=42) (actual time=0.009..0.017 rows=21 loops=1)
         Filter: (category = 'dairy'::text)
         Rows Removed by Filter: 40
         Buffers: shared hit=4
 Planning:
   Buffers: shared hit=3
 Planning Time: 0.027 ms
 Execution Time: 0.023 ms
(10 rows)

--- Price filter ---
                                                              QUERY PLAN                                                               
---------------------------------------------------------------------------------------------------------------------------------------
 Limit  (cost=0.29..5.65 rows=21 width=42) (actual time=0.009..0.024 rows=21 loops=1)
   Buffers: shared hit=5
   ->  Index Scan using products_pkey on products  (cost=0.29..6801.33 rows=26645 width=42) (actual time=0.009..0.022 rows=21 loops=1)
         Filter: ((price >= '100'::numeric) AND (price <= '200'::numeric))
         Rows Removed by Filter: 81
         Buffers: shared hit=5
 Planning:
   Buffers: shared hit=13
 Planning Time: 0.064 ms
 Execution Time: 0.029 ms
(10 rows)

--- Later page (cursor) ---
                                                              QUERY PLAN                                                               
---------------------------------------------------------------------------------------------------------------------------------------
 Limit  (cost=0.29..1.43 rows=21 width=42) (actual time=0.028..0.033 rows=21 loops=1)
   Buffers: shared hit=7
   ->  Index Scan using products_pkey on products  (cost=0.29..1084.44 rows=19949 width=42) (actual time=0.027..0.031 rows=21 loops=1)
         Index Cond: (id > 100000)
         Buffers: shared hit=7
 Planning:
   Buffers: shared hit=3
 Planning Time: 0.032 ms
 Execution Time: 0.038 ms
(9 rows)

```
