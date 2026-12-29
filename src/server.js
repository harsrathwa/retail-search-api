import express from 'express';
import pg from 'pg';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { readFileSync } from 'node:fs';

const { DATABASE_URL, JWT_SECRET, DEMO_PASSWORD } = process.env;
const pool = new pg.Pool({ connectionString: DATABASE_URL });
const messages = Object.fromEntries(['en', 'hi', 'gu'].map(l =>
  [l, JSON.parse(readFileSync(new URL(`./locales/${l}.json`, import.meta.url)))]));

const langOf = req => req.acceptsLanguages('en', 'hi', 'gu') || 'en';
const fail = (req, res, status, code) =>
  res.status(status).json({ error: { code, message: messages[langOf(req)][code] } });

const int = z.coerce.number().int().positive();
const query = z.object({
  q: z.string().trim().min(1).max(100).optional(),
  category: z.enum(['grocery', 'dairy']).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  cursor: int.optional(),
  limit: int.max(100).default(20)
});

const app = express();
app.use(express.json());

app.post('/auth/login', (req, res) => {
  if (req.body?.password !== DEMO_PASSWORD) return fail(req, res, 401, 'UNAUTHORIZED');
  res.json({ token: jwt.sign({ user: 'demo' }, JWT_SECRET, { expiresIn: '1h' }) });
});

app.use('/products', (req, res, next) => {
  try {
    jwt.verify(req.get('authorization')?.replace('Bearer ', ''), JWT_SECRET);
    next();
  } catch {
    fail(req, res, 401, 'UNAUTHORIZED');
  }
});

app.get('/products', async (req, res) => {
  const parsed = query.safeParse(req.query);
  if (!parsed.success) return fail(req, res, 400, 'VALIDATION');
  const { q, category, minPrice, maxPrice, cursor, limit } = parsed.data;
  const where = [], vals = [];
  const add = (sql, v) => { vals.push(v); where.push(sql.replace('?', `$${vals.length}`)); };
  if (q) add("search @@ websearch_to_tsquery('simple', ?)", q);
  if (category) add('category = ?', category);
  if (minPrice !== undefined) add('price >= ?', minPrice);
  if (maxPrice !== undefined) add('price <= ?', maxPrice);
  if (cursor) add('id > ?', cursor);
  vals.push(limit + 1);
  const { rows } = await pool.query(
    `SELECT id, name_${langOf(req)} AS name, brand, category, price, stock FROM products
     ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
     ORDER BY id LIMIT $${vals.length}`, vals);
  const data = rows.slice(0, limit);
  res.json({ data, nextCursor: rows.length > limit ? data.at(-1).id : null });
});

app.get('/products/:id', async (req, res) => {
  const id = int.safeParse(req.params.id);
  if (!id.success) return fail(req, res, 400, 'VALIDATION');
  const { rows } = await pool.query(
    `SELECT id, name_${langOf(req)} AS name, brand, category, price, stock
     FROM products WHERE id = $1`, [id.data]);
  if (!rows.length) return fail(req, res, 404, 'NOT_FOUND');
  res.json({ data: rows[0] });
});

app.use((req, res) => fail(req, res, 404, 'NOT_FOUND'));
app.use((err, req, res, next) => {
  console.error(err);
  if (err.status === 400) return fail(req, res, 400, 'VALIDATION');
  fail(req, res, 500, 'INTERNAL');
});

app.listen(3000, err => {
  if (err) throw err;
  console.log('Shop is open on http://localhost:3000');
});
