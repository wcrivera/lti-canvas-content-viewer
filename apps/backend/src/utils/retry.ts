// ============================================================================
// RETRY UTILITY - Exponential backoff
// ============================================================================

import logger from './logger';

export interface RetryOptions {
  retries?: number;
  minTimeout?: number;
  maxTimeout?: number;
  factor?: number;
  onRetry?: (error: Error, attempt: number) => void;
}

export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    retries = 3,
    minTimeout = 1000,
    maxTimeout = 10000,
    factor = 2,
    onRetry,
  } = options;

  let lastError: Error;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;

      if (attempt === retries) {
        break;
      }

      const timeout = Math.min(minTimeout * Math.pow(factor, attempt), maxTimeout);
      
      logger.warn(`Retry attempt ${attempt + 1}/${retries} after ${timeout}ms`, {
        error: lastError.message,
      });

      if (onRetry) {
        onRetry(lastError, attempt + 1);
      }

      await new Promise((resolve) => setTimeout(resolve, timeout));
    }
  }

  throw lastError!;
}
