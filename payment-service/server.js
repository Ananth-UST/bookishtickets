const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4004;

// In-memory payment storage
let payments = [];
let paymentIdCounter = 1;

// Health check
app.use('/health', (req, res) => res.status(200).json({ status: 'Payment Service is running' }));

// Process payment endpoint
app.post('/payments/process', async (req, res) => {
  try {
    const { bookingId, amount } = req.body;

    if (!bookingId || !amount) {
      return res.status(400).json({ error: 'Booking ID and amount are required' });
    }

    // Simulate payment processing
    const payment = {
      id: paymentIdCounter++,
      bookingId,
      amount: parseFloat(amount),
      status: 'SUCCESS',
      created_at: new Date().toISOString()
    };

    payments.push(payment);

    // Simulate notification to notification service
    console.log(`Payment processed: Booking ${bookingId}, Amount ${amount}`);

    res.status(201).json({
      message: 'Payment processed successfully',
      payment: {
        id: payment.id,
        bookingId: payment.bookingId,
        amount: payment.amount,
        status: payment.status,
        createdAt: payment.created_at
      }
    });
  } catch (error) {
    console.error('Payment processing error:', error);
    res.status(500).json({ error: 'Payment processing failed' });
  }
});

// Get payment by booking ID
app.get('/payments/booking/:bookingId', (req, res) => {
  try {
    const { bookingId } = req.params;
    const payment = payments.find(p => p.bookingId === parseInt(bookingId));

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({ payment });
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({ error: 'Failed to fetch payment' });
  }
});

// Get all payments
app.get('/payments', (req, res) => {
  try {
    res.json({ payments });
  } catch (error) {
    console.error('Get payments error:', error);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Payment Service Error' });
});

app.listen(PORT, () => {
  console.log(`Payment Service is running on port ${PORT}`);
});
