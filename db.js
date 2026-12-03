const { Pool } = require("pg");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function ready() {
  await pool.query(`CREATE TABLE IF NOT EXISTS events (
    id serial PRIMARY KEY, source text NOT NULL, at timestamptz NOT NULL DEFAULT now())`);
  // Drill switches: set by hand on the server to make a part fail.
  await pool.query(`CREATE TABLE IF NOT EXISTS drill_flags (
    name text PRIMARY KEY, enabled boolean NOT NULL DEFAULT false)`);
}

async function flag(name) {
  const r = await pool.query("SELECT enabled FROM drill_flags WHERE name = $1", [name]);
  return r.rows.length > 0 && r.rows[0].enabled;
}

module.exports = { pool, ready, flag };
