const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASS || 'password',
  database: process.env.DB_NAME || 'payment_db',
});

const initDB = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS payments (
      id SERIAL PRIMARY KEY,
      booking_id INTEGER NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      status VARCHAR(50) DEFAULT 'SUCCESS',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await pool.query(queryText);
    console.log('Payment DB initialized');
  } catch (err) {
    console.error('Error initializing Payment DB:', err);
  }
};

module.exports = { pool, initDB };
