const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASS || 'password',
  database: process.env.DB_NAME || 'event_db',
});

const initDB = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS events (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      venue VARCHAR(255) NOT NULL,
      date TIMESTAMP NOT NULL,
      total_seats INTEGER NOT NULL,
      available_seats INTEGER NOT NULL
    );
  `;
  try {
    await pool.query(queryText);
    console.log('Event DB initialized');
  } catch (err) {
    console.error('Error initializing Event DB:', err);
  }
};

module.exports = { pool, initDB };
