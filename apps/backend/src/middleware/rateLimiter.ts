// ============================================================================
// RATE LIMITER MIDDLEWARE
// ============================================================================

import { Request, Response, NextFunction } from 'express';
import { redis } from '../config/redis';
import { RateLimitError } from '../utils/errors';
import logger from '../utils/logger';

const WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'); // 15 minutes
const MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100');

export async function rateLimiter(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const identifier = req.ip || 'unknown';
    const key = `rate-limit:${identifier}`;

    const current = await redis.incr(key);

    if (current === 1) {
      await redis.pexpire(key, WINDOW_MS);
    }

    if (current > MAX_REQUESTS) {
      const ttl = await redis.pttl(key);
      const resetTime = new Date(Date.now() + ttl);

      res.setHeader('X-RateLimit-Limit', MAX_REQUESTS);
      res.setHeader('X-RateLimit-Remaining', 0);
      res.setHeader('X-RateLimit-Reset', resetTime.toISOString());

      throw new RateLimitError(`Rate limit exceeded. Try again in ${Math.ceil(ttl / 1000)} seconds`);
    }

    res.setHeader('X-RateLimit-Limit', MAX_REQUESTS);
    res.setHeader('X-RateLimit-Remaining', MAX_REQUESTS - current);

    next();
  } catch (error) {
    if (error instanceof RateLimitError) {
      next(error);
    } else {
      logger.error('Rate limiter error:', error);
      next();
    }
  }
}

export default rateLimiter;
