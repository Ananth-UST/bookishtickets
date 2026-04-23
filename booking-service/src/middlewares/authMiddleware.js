const axios = require('axios');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  try {
    const identityUrl = process.env.IDENTITY_SERVICE_URL || 'http://localhost:4001';
    const response = await axios.get(`${identityUrl}/auth/validate`, {
      headers: { Authorization: authHeader }
    });
    
    if (response.data.valid) {
      req.user = response.data.user;
      next();
    } else {
      res.status(401).json({ error: 'Unauthorized: Invalid token' });
    }
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized: Failed to validate token' });
  }
};

module.exports = authMiddleware;
