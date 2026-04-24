import axios from 'axios';

// Create separate instances for each service
const authApi = axios.create({
  baseURL: 'http://localhost:4001/auth', // Auth Service URL
});

const eventApi = axios.create({
  baseURL: 'http://localhost:4002/events', // Event Service URL
});

const bookingApi = axios.create({
  baseURL: 'http://localhost:4003/bookings', // Booking Service URL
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
