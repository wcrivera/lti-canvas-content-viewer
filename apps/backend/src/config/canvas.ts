// ============================================================================
// CANVAS API CONFIGURATION
// ============================================================================

export const canvasConfig = {
  baseURL: process.env.CANVAS_API_URL || 'https://canvas.instructure.com',
  accessToken: process.env.CANVAS_ACCESS_TOKEN || '',
  rateLimit: parseInt(process.env.CANVAS_API_RATE_LIMIT || '100'),
  retryAttempts: parseInt(process.env.CANVAS_API_RETRY_ATTEMPTS || '3'),
  timeout: parseInt(process.env.CANVAS_API_TIMEOUT_MS || '30000'),
};

if (!canvasConfig.accessToken) {
  throw new Error('CANVAS_ACCESS_TOKEN is required');
}

export default canvasConfig;
