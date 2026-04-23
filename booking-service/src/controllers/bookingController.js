const axios = require('axios');
const { pool } = require('../db');

const getBookings = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC', [req.user.userId]);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

const getBookingById = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM bookings WHERE id = $1 AND user_id = $2', [req.params.id, req.user.userId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

const createBooking = async (req, res, next) => {
  try {
    const { event_id, seats } = req.body;
    const user_id = req.user.userId;

    if (!event_id || !seats || seats <= 0) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    // Call Event Service to reserve seats
    const eventUrl = process.env.EVENT_SERVICE_URL || 'http://localhost:4002';
    try {
      await axios.post(`${eventUrl}/events/${event_id}/reserve`, { seats });
    } catch (err) {
      return res.status(400).json({ error: err.response?.data?.error || 'Failed to reserve seats in Event Service' });
    }

    // Create Booking record
    const result = await pool.query(
      'INSERT INTO bookings (user_id, event_id, seats, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [user_id, event_id, seats, 'CONFIRMED'] // For simplicity we go straight to CONFIRMED or PENDING based on logic. Let's say CONFIRMED.
    );
    
    const booking = result.rows[0];

    // Notify using Notification Service via HTTP
    const notificationUrl = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4005';
    try {
      axios.post(`${notificationUrl}/notify`, {
        event: 'booking_confirmed',
        payload: { booking_id: booking.id, user_id, event_id, seats }
      }).catch(e => console.error('Failed to send notification:', e.message));
    } catch (err) {
      console.error('Notification error:', err.message);
    }

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

module.exports = { getBookings, getBookingById, createBooking };
