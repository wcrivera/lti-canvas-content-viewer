// ============================================================================
// CACHE SERVICE - Redis helpers específicos
// ============================================================================

import { cacheGet, cacheSet, cacheDel, cacheDelPattern } from '../config/redis';
import logger from '../utils/logger';

const CACHE_PREFIX = {
  COURSE: 'course:',
  MODULE: 'module:',
  ITEM: 'item:',
  PARSED: 'parsed:',
};

const DEFAULT_TTL = {
  COURSE: 3600, // 1 hour
  MODULE: 3600, // 1 hour
  CONTENT: 7200, // 2 hours
  PARSED: 1800, // 30 minutes
};

export async function getCachedCourse<T>(courseId: number): Promise<T | null> {
  const key = `${CACHE_PREFIX.COURSE}${courseId}`;
  return cacheGet<T>(key);
}

export async function setCachedCourse<T>(courseId: number, data: T): Promise<void> {
  const key = `${CACHE_PREFIX.COURSE}${courseId}`;
  await cacheSet(key, data, DEFAULT_TTL.COURSE);
  logger.debug('Course cached', { courseId });
}

export async function getCachedModule<T>(moduleId: number): Promise<T | null> {
  const key = `${CACHE_PREFIX.MODULE}${moduleId}`;
  return cacheGet<T>(key);
}

export async function setCachedModule<T>(moduleId: number, data: T): Promise<void> {
  const key = `${CACHE_PREFIX.MODULE}${moduleId}`;
  await cacheSet(key, data, DEFAULT_TTL.MODULE);
  logger.debug('Module cached', { moduleId });
}

export async function getCachedParsedModule<T>(moduleId: number): Promise<T | null> {
  const key = `${CACHE_PREFIX.PARSED}module:${moduleId}`;
  return cacheGet<T>(key);
}

export async function setCachedParsedModule<T>(moduleId: number, data: T): Promise<void> {
  const key = `${CACHE_PREFIX.PARSED}module:${moduleId}`;
  await cacheSet(key, data, DEFAULT_TTL.PARSED);
  logger.debug('Parsed module cached', { moduleId });
}

export async function invalidateCourse(courseId: number): Promise<void> {
  await cacheDelPattern(`${CACHE_PREFIX.COURSE}${courseId}*`);
  logger.info('Course cache invalidated', { courseId });
}

export async function invalidateModule(moduleId: number): Promise<void> {
  await cacheDel(`${CACHE_PREFIX.MODULE}${moduleId}`);
  await cacheDel(`${CACHE_PREFIX.PARSED}module:${moduleId}`);
  logger.info('Module cache invalidated', { moduleId });
}

export default {
  getCachedCourse,
  setCachedCourse,
  getCachedModule,
  setCachedModule,
  getCachedParsedModule,
  setCachedParsedModule,
  invalidateCourse,
  invalidateModule,
};
