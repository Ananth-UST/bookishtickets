const { pool } = require('../db');

const getEvents = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY date ASC');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

const getEventById = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM events WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

const createEvent = async (req, res, next) => {
  try {
    const { name, description, venue, date, total_seats } = req.body;
    if (!name || !venue || !date || !total_seats) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const available_seats = total_seats;

    const result = await pool.query(
      'INSERT INTO events (name, description, venue, date, total_seats, available_seats) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, description, venue, date, total_seats, available_seats]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

// Internal endpoint for Booking Service to reserve seats
const reserveSeats = async (req, res, next) => {
  try {
    const { seats } = req.body;
    const { id } = req.params;

    // A real implementation would use a transaction and row locking
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const eventRes = await client.query('SELECT available_seats FROM events WHERE id = $1 FOR UPDATE', [id]);
      
      if (eventRes.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(404).json({ error: 'Event not found' });
      }

      const available_seats = eventRes.rows[0].available_seats;
      if (available_seats < seats) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'Not enough seats available' });
      }

      const updateRes = await client.query(
        'UPDATE events SET available_seats = available_seats - $1 WHERE id = $2 RETURNING *',
        [seats, id]
      );
      
      await client.query('COMMIT');
      res.json(updateRes.rows[0]);
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }

  } catch (err) {
    next(err);
  }
};

module.exports = { getEvents, getEventById, createEvent, reserveSeats };
