import pg from "pg";

/* ============================================
  PostgreSQL Connection Pool
============================================ */

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default pool;
