import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Calendar, 
  Ticket, 
  TrendingUp, 
  Clock,
  MapPin,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Star,
  Activity,
  DollarSign,
  Users,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  Download,
  Settings,
  Bell,
  Search,
  Filter,
  PlusCircle
} from 'lucide-react';
import { authApi, bookingApi, eventApi } from '../api';

function Dashboard({ token }) {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('all');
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

        const eventsRes = await eventApi.get('');
        setEvents(eventsRes.data.events || []);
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

  const stats = {
    totalBookings: bookings.length,
    confirmedBookings: bookings.filter(b => b.status === 'CONFIRMED').length,
    totalSpent: bookings.reduce((sum, b) => sum + (b.total_price || 0), 0),
    upcomingEvents: bookings.filter(b => b.status === 'CONFIRMED').length,
    attendanceRate: bookings.length > 0 ? Math.round((bookings.filter(b => b.status === 'CONFIRMED').length / bookings.length) * 100) : 0,
  };

  const recentBookings = bookings.slice(0, 5);
  const upcomingEvents = bookings.filter(b => b.status === 'CONFIRMED').slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="relative"
        >
          <div className="h-16 w-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
            <Activity className="h-8 w-8 text-white" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold premium-text-gradient mb-2">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-dark-400">
                Here's what's happening with your events today.
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-morphism-dark p-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <Bell className="h-5 w-5 text-white" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-morphism-dark p-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <Settings className="h-5 w-5 text-white" />
              </motion.button>
              <Link
                to="/create-event"
                className="premium-button-accent flex items-center space-x-2"
              >
                <PlusCircle className="h-5 w-5" />
                <span>Create Event</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <motion.div variants={itemVariants} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-400 text-sm mb-1">Total Bookings</p>
                <p className="text-3xl font-bold text-white">{stats.totalBookings}</p>
                <div className="flex items-center space-x-1 mt-2">
                  <ArrowUp className="h-4 w-4 text-success-400" />
                  <span className="text-success-400 text-sm">12% from last month</span>
                </div>
              </div>
              <div className="h-12 w-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                <Ticket className="h-6 w-6 text-primary-400" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="stat-card border-l-accent-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-400 text-sm mb-1">Confirmed</p>
                <p className="text-3xl font-bold text-white">{stats.confirmedBookings}</p>
                <div className="flex items-center space-x-1 mt-2">
                  <ArrowUp className="h-4 w-4 text-accent-400" />
                  <span className="text-accent-400 text-sm">8% increase</span>
                </div>
              </div>
              <div className="h-12 w-12 bg-accent-500/20 rounded-xl flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-accent-400" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="stat-card border-l-success-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-400 text-sm mb-1">Total Spent</p>
                <p className="text-3xl font-bold text-white">${stats.totalSpent}</p>
                <div className="flex items-center space-x-1 mt-2">
                  <ArrowUp className="h-4 w-4 text-success-400" />
                  <span className="text-success-400 text-sm">23% growth</span>
                </div>
              </div>
              <div className="h-12 w-12 bg-success-500/20 rounded-xl flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-success-400" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="stat-card border-l-warning-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-400 text-sm mb-1">Attendance Rate</p>
                <p className="text-3xl font-bold text-white">{stats.attendanceRate}%</p>
                <div className="flex items-center space-x-1 mt-2">
                  <ArrowDown className="h-4 w-4 text-warning-400" />
                  <span className="text-warning-400 text-sm">3% decrease</span>
                </div>
              </div>
              <div className="h-12 w-12 bg-warning-500/20 rounded-xl flex items-center justify-center">
                <Users className="h-6 w-6 text-warning-400" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2"
          >
            <div className="premium-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Recent Bookings</h2>
                <Link
                  to="/bookings"
                  className="text-primary-400 hover:text-primary-300 text-sm transition-colors"
                >
                  View all
                </Link>
              </div>
              
              {recentBookings.length === 0 ? (
                <div className="text-center py-12">
                  <div className="h-16 w-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Ticket className="h-8 w-8 text-dark-600" />
                  </div>
                  <p className="text-dark-400">No bookings yet</p>
                  <Link
                    to="/"
                    className="premium-button mt-4 inline-block"
                  >
                    Browse Events
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentBookings.map((booking, index) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-morphism-dark rounded-xl p-4 border border-white/10"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="h-12 w-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                            <Ticket className="h-6 w-6 text-primary-400" />
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">Booking #{booking.id}</h3>
                            <p className="text-dark-400 text-sm">Event ID: {booking.event_id}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`badge badge-${
                            booking.status === 'CONFIRMED' ? 'success' : 
                            booking.status === 'PENDING' ? 'warning' : 'danger'
                          }`}>
                            {booking.status}
                          </span>
                          <p className="text-dark-400 text-sm mt-1">
                            {new Date(booking.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="premium-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Upcoming Events</h2>
                <Calendar className="h-5 w-5 text-primary-400" />
              </div>
              
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-12">
                  <div className="h-16 w-16 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-dark-600" />
                  </div>
                  <p className="text-dark-400">No upcoming events</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingEvents.map((booking, index) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-morphism-dark rounded-xl p-4 border border-white/10"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="h-10 w-10 bg-accent-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="h-5 w-5 text-accent-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-medium">Event #{booking.event_id}</h3>
                          <p className="text-dark-400 text-sm mt-1">
                            {booking.seats} seats booked
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Clock className="h-3 w-3 text-dark-500" />
                            <span className="text-dark-500 text-xs">
                              {new Date(booking.created_at).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Activity Chart */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="mt-8"
        >
          <div className="premium-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Booking Activity</h2>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm rounded-lg bg-primary-500/20 text-primary-400 border border-primary-500/30">
                  Week
                </button>
                <button className="px-3 py-1 text-sm rounded-lg glass-morphism-dark text-dark-400 border border-white/10">
                  Month
                </button>
                <button className="px-3 py-1 text-sm rounded-lg glass-morphism-dark text-dark-400 border border-white/10">
                  Year
                </button>
              </div>
            </div>
            
            {/* Simple Chart Visualization */}
            <div className="h-64 flex items-end justify-between space-x-2">
              {[65, 80, 45, 90, 70, 85, 60].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="flex-1 bg-gradient-to-t from-primary-500 to-accent-500 rounded-t-lg"
                />
              ))}
            </div>
            
            <div className="flex justify-between mt-4 text-dark-500 text-sm">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;
