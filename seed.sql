TRUNCATE products RESTART IDENTITY;
WITH items(n,en,hi,gu,cat,unit,base,brands) AS (VALUES
 (0,'Rice','चावल','ચોખા','grocery','kg',80,ARRAY['India Gate','Daawat']),
 (1,'Milk','दूध','દૂધ','dairy','L',60,ARRAY['Amul','Mother Dairy']),
 (2,'Oil','तेल','તેલ','grocery','L',150,ARRAY['Fortune','Saffola']),
 (3,'Sugar','चीनी','ખાંડ','grocery','kg',45,ARRAY['Madhur','Uttam']),
 (4,'Atta','आटा','લોટ','grocery','kg',50,ARRAY['Aashirvaad','Pillsbury']),
 (5,'Ghee','घी','ઘી','dairy','L',600,ARRAY['Amul','Patanjali']))
INSERT INTO products (name_en,name_hi,name_gu,brand,category,price,stock)
SELECT en||' '||qty||' '||unit, hi||' '||qty||' '||unit, gu||' '||qty||' '||unit,
  brands[1+floor(random()*2)::int], cat,
  round((base*qty*(0.9+random()*0.3))::numeric,2), floor(random()*200)::int
FROM (SELECT g, (ARRAY[1,2,5])[1+floor(random()*3)::int] AS qty
      FROM generate_series(1,120000) g) x
JOIN items ON items.n = x.g % 6;
ANALYZE products;
