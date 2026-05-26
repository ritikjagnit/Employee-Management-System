require('dotenv').config();
const db = require('./db');

async function test() {
  try {
    const res = await db.query(`
      SELECT table_schema, table_name 
      FROM information_schema.tables 
      WHERE table_name = 'employees';
    `);
    console.log("Tables found:", res.rows);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    process.exit();
  }
}
test();
