import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { eventApi, bookingApi } from '../api';

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [seats, setSeats] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await eventApi.get(`/${id}`);
        console.log('Event details fetched:', res.data.event);
        setEvent(res.data.event);
      } catch (err) {
        setError('Failed to fetch event details');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();

    // Set up polling for real-time seat updates
    const interval = setInterval(fetchEvent, 3000); // Refresh every 3 seconds

    return () => clearInterval(interval);
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }

    try {
      // 1. Create Booking
      const bookingRes = await bookingApi.post('', { event_id: event.id, seats });

      setBookingSuccess(true);
      // Refresh event details
      const res = await eventApi.get(`/${id}`);
      setEvent(res.data.event);
    } catch (err) {
      setError(err.response?.data?.error || 'Booking failed');
    }
  };

  if (loading) return <div className="container text-center">Loading event...</div>;
  if (error && !event) return <div className="container text-center text-danger">{error}</div>;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2>{event.name}</h2>
        <p className="text-muted">{new Date(event.date).toLocaleString()} | {event.venue}</p>
        <div className="mt-2 mb-1">
          <p>{event.description || 'No description provided.'}</p>
        </div>
        <p className="mb-1">
          <strong>Available Seats:</strong> 
          <span style={{ 
            color: event.available_seats === 0 ? 'var(--danger)' : 
                   event.available_seats < event.total_seats * 0.2 ? 'var(--warning)' : 'var(--text)',
            fontWeight: 'bold'
          }}>
            {event.available_seats} / {event.total_seats}
          </span>
          {event.available_seats === 0 && (
            <span style={{ color: 'var(--danger)', marginLeft: '0.5rem' }}>
              (SOLD OUT)
            </span>
          )}
        </p>
        
        {bookingSuccess ? (
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '8px', color: 'var(--secondary)' }}>
            Successfully booked {seats} seat(s) and processed payment!
          </div>
        ) : (
          <form onSubmit={handleBook} className="mt-2" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Number of Seats</label>
              <input 
                type="number" 
                className="form-control" 
                min="1" 
                max={event.available_seats} 
                value={seats} 
                onChange={(e) => setSeats(Number(e.target.value))} 
                required 
              />
            </div>
            <button type="submit" className="btn" disabled={event.available_seats === 0}>
              Book Now
            </button>
          </form>
        )}
        {error && bookingSuccess === false && <p style={{ color: 'var(--danger)', marginTop: '1rem' }}>{error}</p>}
      </div>
    </div>
  );
}

export default EventDetails;
