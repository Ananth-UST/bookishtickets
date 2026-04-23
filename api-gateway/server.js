const express = require('express');
const cors = require('cors');
const proxy = require('express-http-proxy');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// JWT Middleware to extract user info and add headers
const jwtMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.headers['x-user-id'] = decoded.userId;
      req.headers['x-user-role'] = decoded.role;
    } catch (error) {
      // Invalid token - continue without headers
    }
  }
  
  next();
};

const app = express();
app.use(cors());
app.use(express.json());
app.use(jwtMiddleware);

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
    if (req.headers['x-user-id']) {
      headers['x-user-id'] = req.headers['x-user-id'];
    }
    if (req.headers['x-user-role']) {
      headers['x-user-role'] = req.headers['x-user-role'];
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
    if (req.headers['x-user-id']) {
      headers['x-user-id'] = req.headers['x-user-id'];
    }
    if (req.headers['x-user-role']) {
      headers['x-user-role'] = req.headers['x-user-role'];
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

// Centralized error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Gateway Error' });
});

app.listen(PORT, () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
