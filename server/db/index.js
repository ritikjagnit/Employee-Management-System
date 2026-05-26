const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

console.log('Database URL configured to point to:', process.env.DATABASE_URL ? process.env.DATABASE_URL.split('@')[1] || 'Local DB' : 'None');

module.exports = {
  query: (text, params) => pool.query(text, params),
};
