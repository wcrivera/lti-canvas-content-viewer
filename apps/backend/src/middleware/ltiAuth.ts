// ============================================================================
// LTI AUTH MIDDLEWARE
// ============================================================================

import { Request, Response, NextFunction } from 'express';
import { LTISession } from '../models/LTISession';
import { AuthenticationError } from '../utils/errors';
import logger from '../utils/logger';

export async function ltiAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      throw new AuthenticationError('No token provided');
    }

    const session = await LTISession.findOne({ session_token: token, status: 'active' });

    if (!session) {
      throw new AuthenticationError('Invalid session');
    }

    if (session.expires_at < new Date()) {
      session.status = 'expired';
      await session.save();
      throw new AuthenticationError('Session expired');
    }

    // Update last activity
    session.last_activity = new Date();
    await session.save();

    // Attach session to request
    (req as any).session = session;

    next();
  } catch (error) {
    next(error);
  }
}

export default ltiAuth;
