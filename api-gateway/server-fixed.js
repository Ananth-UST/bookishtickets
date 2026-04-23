const express = require('express');
const cors = require('cors');
const proxy = require('express-http-proxy');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// The services URLs
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
const EVENT_SERVICE_URL = process.env.EVENT_SERVICE_URL || 'http://localhost:4002';
const BOOKING_SERVICE_URL = process.env.BOOKING_SERVICE_URL || 'http://localhost:4003';
const PAYMENT_SERVICE_URL = process.env.PAYMENT_SERVICE_URL || 'http://localhost:4004';

app.use('/health', (req, res) => res.status(200).json({ status: 'API Gateway is running' }));

// Route to Auth Service
app.use('/api/auth', proxy(AUTH_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return '/auth' + req.url;
  }
}));

app.use('/api/users', proxy(AUTH_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return '/users' + req.url;
  }
}));

// Route to Event Service
app.use('/api/events', proxy(EVENT_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return '/events' + req.url;
  },
  proxyReqHeaders: (req) => {
    const headers = {};
    if (req.headers.authorization) {
      headers.authorization = req.headers.authorization;
    }
    return headers;
  }
}));

// Route to Booking Service
app.use('/api/bookings', proxy(BOOKING_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return '/bookings' + req.url;
  },
  proxyReqHeaders: (req) => {
    const headers = {};
    if (req.headers.authorization) {
      headers.authorization = req.headers.authorization;
    }
    return headers;
  }
}));

// Route to Payment Service
app.use('/api/payments', proxy(PAYMENT_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    return '/payments' + req.url;
  },
  proxyReqHeaders: (req) => {
    const headers = {};
    if (req.headers.authorization) {
      headers.authorization = req.headers.authorization;
    }
    return headers;
  }
}));

// Only handle specific errors, not all errors
app.use((err, req, res, next) => {
  console.error('Proxy Error:', err);
  if (!res.headersSent) {
    res.status(500).json({ error: 'Proxy Error' });
  }
});

app.listen(PORT, () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
