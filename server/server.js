require('dotenv').config();
console.log("Loaded URI:", process.env.MONGODB_URI);
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/auth');
const topicRoutes = require('./routes/topics');
const statsRoutes = require('./routes/stats');
const { startCronJobs } = require('./services/cron');

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://skill-decay-tracker-1.onrender.com",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(cookieParser());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/topics', topicRoutes);
app.use('/api/stats', statsRoutes);

const path = require('path');

// health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});


// error handler
app.use(errorHandler);

async function start() {
  await connectDB();
  startCronJobs();
  app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
  });
}

start();
