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
        console.log('Events fetched:', res.data.events);
        setEvents(res.data.events || []);
      } catch (err) {
        console.error('Failed to fetch events', err);
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    fetchEvents();

    // Set up polling for real-time updates
    const interval = setInterval(fetchEvents, 3000); // Refresh every 3 seconds

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  // Add console log to verify polling is active
  useEffect(() => {
    console.log('Events polling active');
  }, []);

  if (loading) return <div className="container text-center">Loading events...</div>;

  return (
    <div className="container">
      <div className="flex justify-between items-center mb-1">
        <h2>Upcoming Events</h2>
        <button 
          onClick={() => {
            console.log('Manual refresh triggered');
            const fetchEvents = async () => {
              try {
                const res = await eventApi.get('');
                console.log('Events fetched:', res.data.events);
                setEvents(res.data.events || []);
              } catch (err) {
                console.error('Failed to fetch events', err);
              } finally {
                setLoading(false);
              }
            };
            fetchEvents();
          }} 
          className="btn btn-secondary" 
          style={{ marginLeft: '1rem' }}
        >
          Refresh Events
        </button>
      </div>
      <div className="grid">
        {events.map((event) => (
          <div key={event.id} className="card">
            <h3>{event.name}</h3>
            <p className="text-muted">{new Date(event.date).toLocaleString()}</p>
            <p className="text-muted mb-1">{event.venue}</p>
            <p className="text-muted mb-1">
              {event.available_seats} / {event.total_seats} seats available
              <span style={{ 
                color: event.available_seats === 0 ? 'var(--danger)' : 
                       event.available_seats < event.total_seats * 0.2 ? 'var(--warning)' : 'var(--text)',
                fontWeight: 'bold'
              }}>
                {event.available_seats === 0 && '(SOLD OUT)'}
              </span>
            </p>
            <Link to={`/events/${event.id}`} className="btn" style={{ display: 'block' }}>View Details</Link>
          </div>
        ))}
        {events.length === 0 && <p>No events available right now.</p>}
      </div>
    </div>
  );
}

export default Events;
