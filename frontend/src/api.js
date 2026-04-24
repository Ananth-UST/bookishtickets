import axios from 'axios';

// Create separate instances for each service
const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API || 'http://localhost:4001/auth',
});

const eventApi = axios.create({
  baseURL: import.meta.env.VITE_EVENT_API || 'http://localhost:4002/events',
});

const bookingApi = axios.create({
  baseURL: import.meta.env.VITE_BOOKING_API || 'http://localhost:4003/bookings',
});

// Add token interceptor to all APIs
const addTokenInterceptor = (apiInstance) => {
  apiInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
};

addTokenInterceptor(authApi);
addTokenInterceptor(eventApi);
addTokenInterceptor(bookingApi);

export { authApi, eventApi, bookingApi };
