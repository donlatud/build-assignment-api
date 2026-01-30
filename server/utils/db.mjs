// Create PostgreSQL Connection Pool here !
import * as pg from "pg";
import "dotenv/config";
const { Pool } = pg.default;

const dbUrl = process.env.DB_URL;

const pool = new Pool({
  connectionString: dbUrl,
});

export {pool};
