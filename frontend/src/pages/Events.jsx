import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  MapPin, 
  Users, 
  RefreshCw, 
  Star, 
  Clock,
  TrendingUp,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { eventApi } from '../api';

function Events({ token }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await eventApi.get('');
        setEvents(res.data.events || []);
      } catch (err) {
        console.error('Failed to fetch events', err);
      } finally {
        setLoading(false);
        setIsRefreshing(false);
      }
    };

    fetchEvents();
    const interval = setInterval(fetchEvents, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await eventApi.get('');
      setEvents(res.data.events || []);
    } catch (err) {
      console.error('Failed to refresh events', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getSeatStatus = (available, total) => {
    const percentage = (available / total) * 100;
    if (available === 0) return { status: 'sold-out', color: 'danger', text: 'SOLD OUT' };
    if (percentage < 20) return { status: 'limited', color: 'warning', text: 'Limited Seats' };
    if (percentage < 50) return { status: 'filling', color: 'accent', text: 'Filling Fast' };
    return { status: 'available', color: 'success', text: 'Available' };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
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
            <Calendar className="h-8 w-8 text-white" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10"></div>
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative"
              >
                <Sparkles className="h-12 w-12 text-accent-400" />
              </motion.div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold premium-text-gradient mb-6 text-shadow-lg">
              Discover Amazing Events
            </h1>
            <p className="text-xl md:text-2xl text-dark-300 mb-8 max-w-3xl mx-auto">
              Find and book tickets for the most exciting events in your area. 
              From concerts to conferences, we've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-dark-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="premium-input pl-12 pr-4 py-3 w-64 md:w-96"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="premium-button flex items-center space-x-2"
              >
                <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="stat-card"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-primary-500/20 rounded-lg">
                  <Calendar className="h-6 w-6 text-primary-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{events.length}</p>
                  <p className="text-sm text-dark-400">Total Events</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="stat-card border-l-accent-500"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-accent-500/20 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-accent-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {events.filter(e => e.available_seats > 0).length}
                  </p>
                  <p className="text-sm text-dark-400">Available Now</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="stat-card border-l-success-500"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-success-500/20 rounded-lg">
                  <Users className="h-6 w-6 text-success-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {events.reduce((sum, e) => sum + e.available_seats, 0)}
                  </p>
                  <p className="text-sm text-dark-400">Total Seats</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="stat-card border-l-warning-500"
            >
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-warning-500/20 rounded-lg">
                  <Clock className="h-6 w-6 text-warning-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">24/7</p>
                  <p className="text-sm text-dark-400">Live Updates</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredEvents.map((event, index) => {
                const seatStatus = getSeatStatus(event.available_seats, event.total_seats);
                const seatPercentage = (event.available_seats / event.total_seats) * 100;
                
                return (
                  <motion.div
                    key={event.id}
                    variants={cardVariants}
                    layout
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ y: -10 }}
                    className="event-card"
                  >
                    {/* Event Image */}
                    <div className="relative overflow-hidden rounded-xl mb-6">
                      <div className="h-48 bg-gradient-to-br from-primary-600/20 to-accent-600/20 flex items-center justify-center">
                        <Calendar className="h-16 w-16 text-primary-400" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className={`badge badge-${seatStatus.color}`}>
                          {seatStatus.text}
                        </span>
                      </div>
                      {event.featured && (
                        <div className="absolute top-4 left-4">
                          <div className="flex items-center space-x-1 bg-accent-500/20 px-3 py-1 rounded-full border border-accent-500/30">
                            <Star className="h-3 w-3 text-accent-400" />
                            <span className="text-xs text-accent-400">Featured</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Event Details */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                          {event.name}
                        </h3>
                        <div className="flex items-center space-x-2 text-dark-400">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{event.venue}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-dark-400 mt-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">
                            {new Date(event.date).toLocaleDateString()} at{' '}
                            {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      {/* Seats Progress */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-dark-400">Available Seats</span>
                          <span className="text-sm font-medium text-white">
                            {event.available_seats} / {event.total_seats}
                          </span>
                        </div>
                        <div className="w-full bg-dark-700 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${seatPercentage}%` }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className={`h-2 rounded-full bg-gradient-to-r ${
                              seatStatus.color === 'success' ? 'from-success-500 to-success-400' :
                              seatStatus.color === 'warning' ? 'from-warning-500 to-warning-400' :
                              seatStatus.color === 'danger' ? 'from-danger-500 to-danger-400' :
                              'from-accent-500 to-accent-400'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Price and Action */}
                      <div className="flex items-center justify-between pt-4">
                        <div>
                          <p className="text-2xl font-bold text-white">${event.price || 29}</p>
                          <p className="text-xs text-dark-400">per ticket</p>
                        </div>
                        <Link
                          to={`/events/${event.id}`}
                          className={`premium-button text-sm px-6 py-2 ${
                            seatStatus.color === 'danger' ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                          onClick={(e) => seatStatus.color === 'danger' && e.preventDefault()}
                        >
                          {seatStatus.color === 'danger' ? 'Sold Out' : 'View Details'}
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="h-24 w-24 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-12 w-12 text-dark-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No Events Found</h3>
              <p className="text-dark-400">
                {searchTerm || filterCategory !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Check back later for new events'}
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Events;
