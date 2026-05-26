require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'Task service is running',
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.originalUrl} not found`,
  });
});

const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URI;

// MongoDB Connection with Retry
const connectWithRetry = () => {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log('Connected to MongoDB');

      app.listen(PORT, () => {
        console.log(`Task Service running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error(
        'MongoDB connection failed, retrying in 5s...',
        err.message
      );

      setTimeout(connectWithRetry, 5000);
    });
};

connectWithRetry();