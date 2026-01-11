// ============================================================================
// LTI CONTROLLER - LTI 1.1 Launch Handler
// ============================================================================

import { Request, Response } from 'express';
import crypto from 'crypto';
import { LTISession } from '../models/LTISession';
import logger from '../utils/logger';
import { AuthenticationError } from '../utils/errors';

const LTI_CONSUMER_KEY = process.env.LTI_CONSUMER_KEY || '';
const LTI_CONSUMER_SECRET = process.env.LTI_CONSUMER_SECRET || '';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

console.log(LTI_CONSUMER_SECRET)

/**
 * Valida OAuth 1.0 signature (LTI 1.1)
 */
function validateLTISignature(req: Request): boolean {
  // Implementación simplificada - en producción usar librería ims-lti
  const providedSignature = req.body.oauth_signature;
  const consumerKey = req.body.oauth_consumer_key;
  
  console.log(providedSignature)

  if (consumerKey !== LTI_CONSUMER_KEY) {
    return false;
  }

  // TODO: Implementar validación completa de OAuth signature
  // Por ahora, solo validamos consumer key
  return true;
}

/**
 * LTI Launch - Punto de entrada desde Canvas
 */
export async function handleLTILaunch(req: Request, res: Response): Promise<void> {
  try {
    logger.info('LTI Launch received', {
      user_id: req.body.user_id,
      context_id: req.body.context_id,
    });

    // Validate LTI signature
    if (!validateLTISignature(req)) {
      throw new AuthenticationError('Invalid LTI signature');
    }

    const {
      user_id,
      lis_person_name_full,
      roles,
      context_id,
      custom_canvas_user_id,
      custom_canvas_course_id,
    } = req.body;

    // Determine role
    const isInstructor = roles?.includes('Instructor') || roles?.includes('Administrator');
    const role = isInstructor ? 'Instructor' : 'Learner';

    const canvasUserId = custom_canvas_user_id || user_id;
    const courseId = custom_canvas_course_id || context_id;

    // Generate session token
    const sessionToken = crypto.randomBytes(32).toString('hex');

    // Create LTI session
    const session = new LTISession({
      session_token: sessionToken,
      user_id: canvasUserId,
      user_name: lis_person_name_full || 'Usuario',
      course_id: courseId,
      role,
      status: 'active',
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    });

    await session.save();
    logger.info('LTI session created', { user_id: canvasUserId, role });

    // Redirect to frontend with token
    const redirectUrl = `${FRONTEND_URL}?token=${sessionToken}&course_id=${courseId}`;
    res.redirect(redirectUrl);
  } catch (error: any) {
    logger.error('LTI launch error:', error);
    res.status(500).send('Error processing LTI launch');
  }
}

/**
 * Validate session token
 */
export async function validateToken(req: Request, res: Response): Promise<void> {
  try {
    const { token } = req.body;

    if (!token) {
      res.status(400).json({ ok: false, error: 'Token required' });
      return;
    }

    const session = await LTISession.findOne({ session_token: token });

    if (!session) {
      res.status(401).json({ ok: false, error: 'Invalid token' });
      return;
    }

    if (session.expires_at < new Date()) {
      res.status(401).json({ ok: false, error: 'Token expired' });
      return;
    }

    // Update last activity
    session.last_activity = new Date();
    await session.save();

    res.json({
      ok: true,
      data: {
        user_id: session.user_id,
        user_name: session.user_name,
        course_id: session.course_id,
        role: session.role,
      },
    });
  } catch (error: any) {
    logger.error('Token validation error:', error);
    res.status(500).json({ ok: false, error: 'Validation failed' });
  }
}

export default { handleLTILaunch, validateToken };
