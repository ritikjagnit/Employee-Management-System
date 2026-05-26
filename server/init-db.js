require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(50),
    position VARCHAR(100),
    salary NUMERIC(10, 2),
    date_of_joining DATE,
    status VARCHAR(10) DEFAULT 'Active',
    photo_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
  );
`;

async function initDB() {
  try {
    console.log('Connecting to database...');
    await pool.query(createTableQuery);
    console.log('Successfully created employees table!');
  } catch (error) {
    console.error('Error creating table:', error);
  } finally {
    pool.end();
  }
}

initDB();
