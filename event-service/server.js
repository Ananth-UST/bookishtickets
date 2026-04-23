const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const { pool, initDB } = require('./src/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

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

// Middleware to check admin role
const requireAdmin = (req, res, next) => {
  const userRole = req.headers['x-user-role'] || req.user?.role;
  
  if (userRole !== 'ADMIN') {
    return res.status(403).json({ error: 'Forbidden: Admin access required' });
  }
  
  next();
};

const PORT = process.env.PORT || 4002;

// In-memory event storage with sample data
let events = [
  {
    id: 1,
    name: 'Tech Conference 2026',
    description: 'Annual technology conference featuring latest innovations',
    venue: 'Convention Center',
    date: '2026-06-15T09:00:00Z',
    total_seats: 500,
    available_seats: 450
  },
  {
    id: 2,
    name: 'Music Festival',
    description: 'Summer music festival with multiple artists',
    venue: 'Central Park',
    date: '2026-07-20T18:00:00Z',
    total_seats: 1000,
    available_seats: 800
  },
  {
    id: 3,
    name: 'Business Summit',
    description: 'Executive business networking event',
    venue: 'Grand Hotel',
    date: '2026-08-10T08:30:00Z',
    total_seats: 200,
    available_seats: 150
  },
  {
    id: 4,
    name: 'Sports Championship',
    description: 'National sports championship finals',
    venue: 'Sports Arena',
    date: '2026-08-10T08:30:00Z',
    total_seats: 200,
    available_seats: 150
  },
  {
    id: 5,
    name: 'Comedy Night',
    description: 'Stand-up comedy show with top comedians',
    venue: 'Comedy Club',
    date: '2026-09-05T20:00:00Z',
    total_seats: 300,
    available_seats: 280
  },
  {
    id: 6,
    name: 'Food Festival',
    description: 'International food and wine tasting festival',
    venue: 'City Park',
    date: '2026-10-15T12:00:00Z',
    total_seats: 1500,
    available_seats: 1200
  }
];
let eventIdCounter = 7;

// Health check
app.use('/health', (req, res) => res.status(200).json({ status: 'Event Service is running' }));

// Get all events (public - no authentication required)
app.get('/events', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY date ASC');
    res.json({ events: result.rows });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event by ID (protected)
app.get('/events/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM events WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({ event: result.rows[0] });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create new event (admin only)
app.post('/events', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { name, description, venue, date, total_seats } = req.body;

    if (!name || !venue || !date || !total_seats) {
      return res.status(400).json({ error: 'Name, venue, date, and total seats are required' });
    }

    const result = await pool.query(
      'INSERT INTO events (name, description, venue, date, total_seats, available_seats) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, description || '', venue, date, parseInt(total_seats), parseInt(total_seats)]
    );

    res.status(201).json({
      message: 'Event created successfully',
      event: result.rows[0]
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// Update event (admin only)
app.put('/events/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, venue, date, total_seats, available_seats } = req.body;

    const result = await pool.query(
      'UPDATE events SET name = COALESCE($1, name), description = COALESCE($2, description), venue = COALESCE($3, venue), date = COALESCE($4, date), total_seats = COALESCE($5, total_seats), available_seats = COALESCE($6, available_seats) WHERE id = $7 RETURNING *',
      [name, description, venue, date, total_seats ? parseInt(total_seats) : null, available_seats ? parseInt(available_seats) : null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({
      message: 'Event updated successfully',
      event: result.rows[0]
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

// Delete event (admin only)
app.delete('/events/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM events WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({
      message: 'Event deleted successfully'
    });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Event Service Error' });
});

// Initialize database and add sample data
const initializeService = async () => {
  try {
    await initDB();
    
    // Check if events table is empty and add sample data
    const countResult = await pool.query('SELECT COUNT(*) as count FROM events');
    if (parseInt(countResult.rows[0].count) === 0) {
      const sampleEvents = [
        {
          name: 'Tech Conference 2026',
          description: 'Annual technology conference featuring latest innovations',
          venue: 'Convention Center',
          date: '2026-06-15T09:00:00Z',
          total_seats: 500,
          available_seats: 450
        },
        {
          name: 'Music Festival',
          description: 'Summer music festival with multiple artists',
          venue: 'Central Park',
          date: '2026-07-20T18:00:00Z',
          total_seats: 1000,
          available_seats: 800
        },
        {
          name: 'Business Summit',
          description: 'Executive business networking event',
          venue: 'Grand Hotel',
          date: '2026-08-10T08:30:00Z',
          total_seats: 200,
          available_seats: 150
        },
        {
          name: 'Sports Championship',
          description: 'National sports championship finals',
          venue: 'Sports Arena',
          date: '2026-08-10T08:30:00Z',
          total_seats: 200,
          available_seats: 150
        },
        {
          name: 'Comedy Night',
          description: 'Stand-up comedy show with top comedians',
          venue: 'Comedy Club',
          date: '2026-09-05T20:00:00Z',
          total_seats: 300,
          available_seats: 280
        },
        {
          name: 'Food & Wine Expo',
          description: 'Culinary extravaganza with top chefs',
          venue: 'Exhibition Center',
          date: '2026-10-15T12:00:00Z',
          total_seats: 1500,
          available_seats: 1200
        }
      ];

      for (const event of sampleEvents) {
        await pool.query(
          'INSERT INTO events (name, description, venue, date, total_seats, available_seats) VALUES ($1, $2, $3, $4, $5, $6)',
          [event.name, event.description, event.venue, event.date, event.total_seats, event.available_seats]
        );
      }
      console.log('Sample events added to database');
    }
    
    app.listen(PORT, () => {
      console.log(`Event Service is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to initialize Event Service:', error);
    process.exit(1);
  }
};

initializeService();
