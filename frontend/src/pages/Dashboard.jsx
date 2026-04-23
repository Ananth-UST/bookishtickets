import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi, bookingApi } from '../api';

function Dashboard({ token }) {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const userRes = await authApi.get('/me');
        setUser(userRes.data);

        const bookingsRes = await bookingApi.get('');
        setBookings(bookingsRes.data.bookings || []);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token, navigate]);

  if (loading) return <div className="container text-center">Loading dashboard...</div>;

  return (
    <div className="container">
      <div className="card mb-1">
        <h2>Welcome, {user?.name}</h2>
        <p className="text-muted">{user?.email}</p>
        <p className="text-muted">Role: {user?.role}</p>
      </div>

      <h3 className="mt-2 mb-1">My Bookings</h3>
      {bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        <div className="grid">
          {bookings.map((booking) => (
            <div key={booking.id} className="card">
              <h4>Booking #{booking.id}</h4>
              <p>Event ID: {booking.event_id}</p>
              <p>Seats: {booking.seats}</p>
              <p>Status: <span style={{ color: booking.status === 'CONFIRMED' ? 'var(--secondary)' : 'var(--text)' }}>{booking.status}</span></p>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                Booked on: {new Date(booking.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
