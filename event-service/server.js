const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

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
  }
];
let eventIdCounter = 4;

// Health check
app.use('/health', (req, res) => res.status(200).json({ status: 'Event Service is running' }));

// Get all events
app.get('/events', (req, res) => {
  try {
    res.json({ events });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get event by ID
app.get('/events/:id', (req, res) => {
  try {
    const { id } = req.params;
    const event = events.find(e => e.id === parseInt(id));

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json({ event });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// Create new event
app.post('/events', (req, res) => {
  try {
    const { name, description, venue, date, total_seats } = req.body;

    if (!name || !venue || !date || !total_seats) {
      return res.status(400).json({ error: 'Name, venue, date, and total seats are required' });
    }

    const newEvent = {
      id: eventIdCounter++,
      name,
      description: description || '',
      venue,
      date,
      total_seats: parseInt(total_seats),
      available_seats: parseInt(total_seats)
    };

    events.push(newEvent);

    res.status(201).json({
      message: 'Event created successfully',
      event: newEvent
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// Update event
app.put('/events/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, venue, date, total_seats, available_seats } = req.body;

    const eventIndex = events.findIndex(e => e.id === parseInt(id));
    if (eventIndex === -1) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const updatedEvent = {
      ...events[eventIndex],
      name: name || events[eventIndex].name,
      description: description || events[eventIndex].description,
      venue: venue || events[eventIndex].venue,
      date: date || events[eventIndex].date,
      total_seats: total_seats ? parseInt(total_seats) : events[eventIndex].total_seats,
      available_seats: available_seats ? parseInt(available_seats) : events[eventIndex].available_seats
    };

    events[eventIndex] = updatedEvent;

    res.json({
      message: 'Event updated successfully',
      event: updatedEvent
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

// Delete event
app.delete('/events/:id', (req, res) => {
  try {
    const { id } = req.params;
    const eventIndex = events.findIndex(e => e.id === parseInt(id));

    if (eventIndex === -1) {
      return res.status(404).json({ error: 'Event not found' });
    }

    events.splice(eventIndex, 1);

    res.json({ message: 'Event deleted successfully' });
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

app.listen(PORT, () => {
  console.log(`Event Service is running on port ${PORT}`);
});
