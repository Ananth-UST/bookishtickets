const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4001;

// Import routes
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');

// Health check
app.use('/health', (req, res) => res.status(200).json({ status: 'Auth Service is running' }));

// Use routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Auth Service Error' });
});

app.listen(PORT, () => {
  console.log(`Auth Service is running on port ${PORT}`);
});
