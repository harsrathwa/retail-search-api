# Retail Search API

Search 120,000 supermarket products in English, Hindi and Gujarati.
Built with Node.js, Express and PostgreSQL.

## Run it (needs Node 20+ and Docker)

    npm install
    cp .env.example .env
    docker run --name shop-db -e POSTGRES_PASSWORD=pass -e POSTGRES_DB=shop -p 5433:5432 -d postgres:17
    DATABASE_URL=postgres://postgres:pass@localhost:5433/shop npx node-pg-migrate up
    docker exec -i shop-db psql -U postgres -d shop < seed.sql
    node --env-file=.env src/server.js

## Endpoints

- POST /auth/login
- GET /products (q, category, minPrice, maxPrice, cursor, limit)
- GET /products/:id

API documentation is in the docs folder. Query timings are in EXPLAIN.md.
