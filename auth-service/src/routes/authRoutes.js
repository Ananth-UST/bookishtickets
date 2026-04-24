const express = require('express');
const jwt = require('jsonwebtoken');
const { register, login, verifyToken, getProfile, getCurrentUser } = require('../controllers/authController');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';

// Middleware to verify JWT
const verifyTokenMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Register endpoint
router.post('/register', register);

// Login endpoint
router.post('/login', login);

// Verify token endpoint
router.get('/verify', verifyToken);

// Protected routes
router.get('/profile', verifyTokenMiddleware, getProfile);
router.get('/me', verifyTokenMiddleware, getCurrentUser);

module.exports = router;
