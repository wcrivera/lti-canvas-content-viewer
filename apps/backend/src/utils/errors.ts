// ============================================================================
// CUSTOM ERRORS
// ============================================================================

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class CanvasAPIError extends AppError {
  constructor(message: string, statusCode: number = 500) {
    super(`Canvas API Error: ${message}`, statusCode);
  }
}

export class CacheError extends AppError {
  constructor(message: string) {
    super(`Cache Error: ${message}`, 500);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(`Validation Error: ${message}`, 400);
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication failed') {
    super(message, 401);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 404);
  }
}

export class RateLimitError extends AppError {
  constructor(message: string = 'Too many requests') {
    super(message, 429);
  }
}
