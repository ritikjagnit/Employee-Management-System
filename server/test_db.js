require('dotenv').config();
const db = require('./db');

async function test() {
  try {
    console.log("Connecting to:", process.env.DATABASE_URL);
    const res = await db.query('SELECT COUNT(*) FROM employees');
    console.log("Result:", res.rows);
  } catch (error) {
    console.error("Database connection/query error:", error);
  }
}

test();
