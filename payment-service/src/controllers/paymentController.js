const axios = require('axios');
const { pool } = require('../db');

const processPayment = async (req, res, next) => {
  try {
    const { booking_id, amount } = req.body;
    const user_id = req.user.userId;

    if (!booking_id || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // In a real system, we would verify the booking belongs to the user and its status
    
    // Simulate payment processing
    const status = 'SUCCESS';

    const result = await pool.query(
      'INSERT INTO payments (booking_id, amount, status) VALUES ($1, $2, $3) RETURNING *',
      [booking_id, amount, status]
    );

    const payment = result.rows[0];

    // Notify using Notification Service via HTTP
    const notificationUrl = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4005';
    try {
      axios.post(`${notificationUrl}/notify`, {
        event: 'payment_success',
        payload: { payment_id: payment.id, booking_id, amount, status, user_id }
      }).catch(e => console.error('Failed to send notification:', e.message));
    } catch (err) {
      console.error('Notification error:', err.message);
    }

    res.status(201).json(payment);
  } catch (err) {
    next(err);
  }
};

const getPaymentById = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM payments WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    // Note: should ideally check if payment belongs to the user requesting it
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

module.exports = { processPayment, getPaymentById };
