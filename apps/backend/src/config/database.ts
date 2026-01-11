// ============================================================================
// DATABASE CONFIGURATION - MongoDB + Mongoose
// ============================================================================

import mongoose from 'mongoose';
import logger from '../utils/logger';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lti_canvas_dev';
const MIN_POOL_SIZE = parseInt(process.env.MONGODB_MIN_POOL_SIZE || '10');
const MAX_POOL_SIZE = parseInt(process.env.MONGODB_MAX_POOL_SIZE || '50');

export async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(MONGODB_URI, {
      minPoolSize: MIN_POOL_SIZE,
      maxPoolSize: MAX_POOL_SIZE,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    logger.info('✅ MongoDB connected successfully', {
      uri: MONGODB_URI.replace(/\/\/.*:.*@/, '//***:***@'), // Hide credentials
      database: mongoose.connection.db?.databaseName,
    });

    // Handle connection events
    mongoose.connection.on('error', (error) => {
      logger.error('❌ MongoDB connection error:', error);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠️ MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed due to app termination');
      process.exit(0);
    });
  } catch (error) {
    logger.error('❌ Failed to connect to MongoDB:', error);
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.connection.close();
  logger.info('MongoDB connection closed');
}

export { mongoose };
