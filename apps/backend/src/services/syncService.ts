// ============================================================================
// SYNC SERVICE - Sincronización de Canvas data a MongoDB
// ============================================================================

import pLimit from 'p-limit';
import canvasAPIService from './canvasAPI';
import { CourseCacheMetadata } from '../models/CourseCacheMetadata';
import { ModuleCacheMetadata } from '../models/ModuleCacheMetadata';
import { ModuleItemCacheMetadata } from '../models/ModuleItemCacheMetadata';
import logger from '../utils/logger';
import { ISyncStats } from '@lti-canvas/shared-types';

const CACHE_TTL_HOURS = parseInt(process.env.CACHE_TTL_COURSE || '1');
const CONTENT_LIMITER = pLimit(5); // Max 5 concurrent content fetches

export async function syncCourse(
  courseId: number,
  forceRefresh: boolean = false,
  includeContent: boolean = false
): Promise<ISyncStats> {
  const startTime = Date.now();
  const stats: ISyncStats = {
    course_id: courseId,
    modules_synced: 0,
    items_synced: 0,
    content_cached: 0,
    duration_ms: 0,
    errors: [],
    last_sync_at: new Date(),
  };

  try {
    logger.info('Starting course sync', { courseId, forceRefresh, includeContent });

    // Check if sync is needed
    if (!forceRefresh) {
      const existingCache = await CourseCacheMetadata.findOne({ canvas_course_id: courseId });
      if (existingCache && existingCache.next_sync_at > new Date()) {
        logger.info('Course cache is still valid, skipping sync', {
          courseId,
          next_sync_at: existingCache.next_sync_at,
        });
        return stats;
      }
    }

    // 1. Sync course metadata
    const courseData = await canvasAPIService.getCourse(courseId);
    const nextSyncAt = new Date(Date.now() + CACHE_TTL_HOURS * 60 * 60 * 1000);

    await CourseCacheMetadata.findOneAndUpdate(
      { canvas_course_id: courseId },
      {
        canvas_course_id: courseId,
        last_sync_at: new Date(),
        next_sync_at: nextSyncAt,
        sync_status: 'syncing',
        canvas_data: courseData,
      },
      { upsert: true, new: true }
    );

    // 2. Sync modules
    const modules = await canvasAPIService.getModules(courseId);
    logger.info(`Syncing ${modules.length} modules`, { courseId });

    for (const module of modules) {
      try {
        // Save module
        await ModuleCacheMetadata.findOneAndUpdate(
          { canvas_module_id: module.id },
          {
            canvas_course_id: courseId,
            canvas_module_id: module.id,
            last_sync_at: new Date(),
            canvas_data: module,
          },
          { upsert: true, new: true }
        );
        stats.modules_synced++;

        // 3. Sync module items
        const items = await canvasAPIService.getModuleItems(courseId, module.id);
        logger.debug(`Syncing ${items.length} items for module ${module.id}`, { courseId });

        // Process items in parallel with limit
        await Promise.all(
          items.map((item) =>
            CONTENT_LIMITER(async () => {
              try {
                const itemData: any = {
                  canvas_course_id: courseId,
                  canvas_module_id: module.id,
                  canvas_item_id: item.id,
                  last_sync_at: new Date(),
                  canvas_data: item,
                };

                // 4. Cache content if requested
                if (includeContent) {
                  if (item.type === 'Page' && item.page_url) {
                    try {
                      const pageContent = await canvasAPIService.getPage(courseId, item.page_url);
                      itemData.content_cache = {
                        cached_at: new Date(),
                        data: pageContent,
                      };
                      stats.content_cached++;
                    } catch (error: any) {
                      logger.warn('Failed to cache page content', {
                        item_id: item.id,
                        error: error.message,
                      });
                    }
                  } else if (item.type === 'Quiz' && item.content_id) {
                    try {
                      const quizContent = await canvasAPIService.getQuiz(courseId, item.content_id);
                      itemData.content_cache = {
                        cached_at: new Date(),
                        data: quizContent,
                      };
                      stats.content_cached++;
                    } catch (error: any) {
                      logger.warn('Failed to cache quiz content', {
                        item_id: item.id,
                        error: error.message,
                      });
                    }
                  }
                }

                await ModuleItemCacheMetadata.findOneAndUpdate(
                  { canvas_item_id: item.id },
                  itemData,
                  { upsert: true, new: true }
                );
                stats.items_synced++;
              } catch (error: any) {
                stats.errors.push(`Item ${item.id}: ${error.message}`);
              }
            })
          )
        );
      } catch (error: any) {
        stats.errors.push(`Module ${module.id}: ${error.message}`);
      }
    }

    // Mark sync as completed
    await CourseCacheMetadata.findOneAndUpdate(
      { canvas_course_id: courseId },
      { sync_status: 'completed' }
    );

    stats.duration_ms = Date.now() - startTime;
    logger.info('Course sync completed', stats);

    return stats;
  } catch (error: any) {
    logger.error('Course sync failed', { courseId, error: error.message });
    
    await CourseCacheMetadata.findOneAndUpdate(
      { canvas_course_id: courseId },
      {
        sync_status: 'error',
        sync_error: error.message,
      }
    );

    stats.errors.push(`Fatal: ${error.message}`);
    stats.duration_ms = Date.now() - startTime;
    throw error;
  }
}

export default { syncCourse };
