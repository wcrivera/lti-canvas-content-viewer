// ============================================================================
// ERROR HANDLER MIDDLEWARE
// ============================================================================

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import logger from '../utils/logger';

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (error instanceof AppError) {
    logger.warn('Operational error:', {
      message: error.message,
      statusCode: error.statusCode,
      path: req.path,
    });

    res.status(error.statusCode).json({
      ok: false,
      error: error.message,
    });
    return;
  }

  // Unexpected error
  logger.error('Unexpected error:', {
    error: error.message,
    stack: error.stack,
    path: req.path,
  });

  res.status(500).json({
    ok: false,
    error: 'Internal server error',
  });
}

export default errorHandler;
