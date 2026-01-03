import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/database.js';
import { errorHandler, notFound } from './middlewares/error.middleware.js';

// Import routes
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import courseRoutes from './routes/course.routes.js';
import lessonRoutes from './routes/lesson.routes.js';
import enrollmentRoutes from './routes/enrollment.routes.js';
import progressRoutes from './routes/progress.routes.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Initialize express app
const app = express();

// CORS configuration with sensible dev defaults
const allowedOrigins = (process.env.FRONTEND_URLS || process.env.FRONTEND_URL || 'http://localhost:5173,http://localhost:5174')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

// Debug: print configured frontend origins for easier CORS troubleshooting
console.log('🧭 Configured FRONTEND_URLS:', process.env.FRONTEND_URLS || process.env.FRONTEND_URL || '(none)');
console.log('🔒 Allowed CORS origins:', allowedOrigins);

// In development, also allow common local dev origins to avoid CORS when Vite picks a different port
if ((process.env.NODE_ENV || 'development') === 'development') {
  const devOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174'];
  devOrigins.forEach((o) => {
    if (!allowedOrigins.includes(o)) allowedOrigins.push(o);
  });
  console.log('⚙️ Dev allowed origins augmented:', allowedOrigins);
}

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin like mobile apps or curl
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LMS API is running',
    timestamp: new Date().toISOString(),
  });
});

// Root info route
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the LMS API',
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api', lessonRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/progress', progressRoutes);

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Start server with port fallback and retries when EADDRINUSE occurs
// Use a higher default port to avoid conflicts with common services
const DEFAULT_PORT = 5500;
const MAX_RETRIES = 5;

const startServer = (requestedPort = Number(process.env.PORT) || DEFAULT_PORT, attempt = 0) => {
  const port = requestedPort;
  const server = app.listen(port, () => {
    const actualPort = server.address && server.address().port ? server.address().port : port;
    console.log(`🚀 Server running on port ${actualPort}`);
    console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is in use.`);
      if (attempt < MAX_RETRIES) {
        const nextPort = port + 1;
        console.log(`Trying next port ${nextPort} (attempt ${attempt + 1}/${MAX_RETRIES})`);
        // Small delay before retrying
        setTimeout(() => startServer(nextPort, attempt + 1), 200);
      } else {
        console.warn(`All ${MAX_RETRIES} retries failed. Asking OS for a free port.`);
        // Let OS assign a free port
        const fallbackServer = app.listen(0, () => {
          const assigned = fallbackServer.address().port;
          console.log(`🚀 Server running on OS-assigned port ${assigned}`);
          console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
        });

        fallbackServer.on('error', (e) => {
          console.error('Fallback server error:', e);
          process.exit(1);
        });
      }
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
};

startServer();

export default app;
