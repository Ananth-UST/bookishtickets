import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventApi } from '../api';

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await eventApi.get('');
        setEvents(res.data.events || []);
      } catch (err) {
        console.error('Failed to fetch events', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) return <div className="container text-center">Loading events...</div>;

  return (
    <div className="container">
      <div className="flex justify-between items-center mb-1">
        <h2>Upcoming Events</h2>
      </div>
      <div className="grid">
        {events.map((event) => (
          <div key={event.id} className="card">
            <h3>{event.name}</h3>
            <p className="text-muted">{new Date(event.date).toLocaleString()}</p>
            <p className="mb-1">{event.venue}</p>
            <p className="text-muted mb-1">{event.available_seats} / {event.total_seats} seats available</p>
            <Link to={`/events/${event.id}`} className="btn" style={{ display: 'block' }}>View Details</Link>
          </div>
        ))}
        {events.length === 0 && <p>No events available right now.</p>}
      </div>
    </div>
  );
}

export default Events;
