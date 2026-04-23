const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const axios = require('axios');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4003;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// In-memory booking storage
let bookings = [];
let bookingIdCounter = 1;

// Health check
app.use('/health', (req, res) => res.status(200).json({ status: 'Booking Service is running' }));

// Get all bookings for a user
app.get('/bookings', verifyToken, async (req, res) => {
  try {
    const userBookings = bookings.filter(b => b.user_id === req.user.userId);
    res.json({ bookings: userBookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Create a new booking
app.post('/bookings', verifyToken, async (req, res) => {
  try {
    const { event_id, seats } = req.body;

    if (!event_id || !seats) {
      return res.status(400).json({ error: 'Event ID and number of seats are required' });
    }

    // Get event details from event service through API Gateway
    try {
      const token = req.headers.authorization?.split(' ')[1];
      const eventResponse = await axios.get(`http://localhost:4000/api/events/${event_id}`, {
        headers: {
          'Authorization': token ? `Bearer ${token}` : undefined
        }
      });
      const event = eventResponse.data.event;

      if (event.available_seats < seats) {
        return res.status(400).json({ error: 'Not enough seats available' });
      }

      // Create booking
      const booking = {
        id: bookingIdCounter++,
        user_id: req.user.userId,
        event_id: parseInt(event_id),
        seats: parseInt(seats),
        status: 'CONFIRMED',
        created_at: new Date().toISOString()
      };

      bookings.push(booking);

      // Update event available seats
      try {
        const token = req.headers.authorization?.split(' ')[1];
        await axios.patch(`http://localhost:4000/api/events/${event_id}`, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : undefined
          },
          data: {
            available_seats: event.available_seats - parseInt(seats)
          }
        });
      } catch (updateError) {
        console.error('Failed to update event seats:', updateError);
      }

      res.status(201).json({
        message: 'Booking created successfully',
        booking
      });
    } catch (error) {
      console.error('Create booking error:', error);
      res.status(500).json({ error: 'Failed to create booking' });
    }
  } catch (error) {
    console.error('Event service error:', error.message);
    return res.status(400).json({ error: 'Event not found' });
  }
});

// Get booking by ID
app.get('/bookings/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const booking = bookings.find(b => b.id === parseInt(id) && b.user_id === req.user.userId);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Booking Service Error' });
});

app.listen(PORT, () => {
  console.log(`Booking Service is running on port ${PORT}`);
});
