import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import fs from 'fs';

import { env, validateEnv } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { logger } from './utils/logger';

// Import routes
import authRoutes from './routes/auth';
import conversionRoutes from './routes/conversion';
import fileRoutes from './routes/file';

// Validate environment variables
validateEnv();

// Create Express app
const app = express();

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  logger.info('Created uploads directory');
}

// ======================
// MIDDLEWARE
// ======================

// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// CORS configuration
app.use(cors({
  origin: env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
if (env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Static files for uploads
app.use('/uploads', express.static(uploadsDir));

// ======================
// ROUTES
// ======================

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    name: 'Notasi.AI Backend API',
    version: '1.0.0',
    message: 'Backend API is running. For the web interface, please access the frontend at http://localhost:3000',
    endpoints: {
      api: '/api',
      health: '/health',
      docs: '/api/docs',
    },
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    environment: env.NODE_ENV,
  });
});

// API Info
app.get('/api', (req, res) => {
  res.json({
    name: 'Notasi.AI API',
    version: '1.0.0',
    description: 'API untuk konversi not balok dan not angka',
    endpoints: {
      auth: '/api/auth',
      conversion: '/api/convert',
      files: '/api/files',
    },
    documentation: '/api/docs',
  });
});

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/convert', conversionRoutes);
app.use('/api/files', fileRoutes);

// ======================
// ERROR HANDLING
// ======================

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// ======================
// SERVER STARTUP
// ======================

const PORT = env.PORT || 3001;

const startServer = async () => {
  try {
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
      logger.info(`📚 API Info: http://localhost:${PORT}/api`);
      logger.info(`❤️  Health Check: http://localhost:${PORT}/health`);
      logger.info(`🌍 Environment: ${env.NODE_ENV}`);
      
      if (env.SUPABASE_URL) {
        logger.info('📦 Database: Supabase connected');
      } else {
        logger.warn('📦 Database: Using in-memory storage (development mode)');
      }

      if (env.OPENROUTER_API_KEY) {
        logger.info('🤖 AI Service: OpenRouter configured');
      } else {
        logger.warn('🤖 AI Service: Not configured');
      }
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
