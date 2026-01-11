// ============================================================================
// HEALTH CONTROLLER
// ============================================================================

import { Request, Response } from 'express';
import { mongoose } from '../config/database';
import redis from '../config/redis';
import logger from '../utils/logger';

export async function healthCheck(req: Request, res: Response): Promise<void> {
  try {
    const health = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      mongodb: 'disconnected',
      redis: 'disconnected',
    };

    // Check MongoDB
    if (mongoose.connection.readyState === 1) {
      health.mongodb = 'connected';
    }

    // Check Redis
    try {
      await redis.ping();
      health.redis = 'connected';
    } catch (error) {
      logger.warn('Redis health check failed');
    }

    const statusCode = health.mongodb === 'connected' ? 200 : 503;
    res.status(statusCode).json(health);
  } catch (error: any) {
    logger.error('Health check error:', error);
    res.status(503).json({
      status: 'error',
      error: error.message,
    });
  }
}

export default { healthCheck };
