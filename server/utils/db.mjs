// Create PostgreSQL Connection Pool here !
import "dotenv/config";
import * as pg from "pg";
const { Pool } = pg.default;

const dbUrl = process.env.DB_URL;

const pool = new Pool({
  connectionString: dbUrl,
});

export default pool;
