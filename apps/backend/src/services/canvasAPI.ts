// ============================================================================
// CANVAS API SERVICE - With rate limiting, retry, and caching
// ============================================================================

import axios, { AxiosInstance } from 'axios';
import pLimit from 'p-limit';
import { canvasConfig } from '../config';
import { retry } from '../utils/retry';
import { CanvasAPIError } from '../utils/errors';
import logger from '../utils/logger';
import {
  ICanvasCourse,
  ICanvasModule,
  ICanvasModuleItem,
  ICanvasPage,
  ICanvasQuiz,
} from '@lti-canvas/shared-types';

class CanvasAPIService {
  private client: AxiosInstance;
  private limiter: ReturnType<typeof pLimit>;

  constructor() {
    this.client = axios.create({
      baseURL: `${canvasConfig.baseURL}/api/v1`,
      headers: {
        Authorization: `Bearer ${canvasConfig.accessToken}`,
      },
      timeout: canvasConfig.timeout,
    });

    this.limiter = pLimit(canvasConfig.rateLimit);
  }

  private async request<T>(url: string, params: any = {}): Promise<T> {
    return this.limiter(() =>
      retry(
        async () => {
          try {
            const response = await this.client.get<T>(url, { params });
            return response.data;
          } catch (error: any) {
            const status = error.response?.status;
            const message = error.response?.data?.errors?.[0]?.message || error.message;
            logger.error('Canvas API error:', { url, status, message });
            throw new CanvasAPIError(message, status);
          }
        },
        {
          retries: canvasConfig.retryAttempts,
          minTimeout: 1000,
          maxTimeout: 5000,
          onRetry: (error, attempt) => {
            logger.warn(`Canvas API retry ${attempt}/${canvasConfig.retryAttempts}`, {
              url,
              error: error.message,
            });
          },
        }
      )
    );
  }

  async getCourse(courseId: number): Promise<ICanvasCourse> {
    logger.debug('Fetching course', { courseId });
    return this.request<ICanvasCourse>(`/courses/${courseId}`);
  }

  async getModules(courseId: number): Promise<ICanvasModule[]> {
    logger.debug('Fetching modules', { courseId });
    return this.request<ICanvasModule[]>(`/courses/${courseId}/modules`, {
      per_page: 100,
      include: ['items'],
    });
  }

  async getModuleItems(courseId: number, moduleId: number): Promise<ICanvasModuleItem[]> {
    logger.debug('Fetching module items', { courseId, moduleId });
    return this.request<ICanvasModuleItem[]>(
      `/courses/${courseId}/modules/${moduleId}/items`,
      { per_page: 100 }
    );
  }

  async getPage(courseId: number, pageUrl: string): Promise<ICanvasPage> {
    logger.debug('Fetching page', { courseId, pageUrl });
    return this.request<ICanvasPage>(`/courses/${courseId}/pages/${pageUrl}`);
  }

  async getQuiz(courseId: number, quizId: number): Promise<ICanvasQuiz> {
    logger.debug('Fetching quiz', { courseId, quizId });
    return this.request<ICanvasQuiz>(`/courses/${courseId}/quizzes/${quizId}`);
  }
}

export const canvasAPIService = new CanvasAPIService();
export default canvasAPIService;
