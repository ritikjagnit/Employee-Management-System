require('dotenv').config();
const db = require('./db');

async function test() {
  try {
    const query = `
      INSERT INTO employees (
        full_name, email, phone, department, position, salary, date_of_joining, status, photo_url
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;

    const values = [
      'Test User',
      'test@example.com',
      '1234567890',
      'Engineering',
      'Developer',
      '50000',
      '2024-01-01',
      'Active',
      '',
    ];

    const { rows } = await db.query(query, values);
    console.log("Inserted:", rows[0]);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    process.exit();
  }
}
test();
