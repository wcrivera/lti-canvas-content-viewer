// ============================================================================
// GRAPHQL RESOLVERS
// ============================================================================

import { CourseCacheMetadata } from '../models/CourseCacheMetadata';
import { ModuleCacheMetadata } from '../models/ModuleCacheMetadata';
import { ModuleItemCacheMetadata } from '../models/ModuleItemCacheMetadata';
import { syncService, parserService, cacheService } from '../services';
import { NotFoundError } from '../utils/errors';
import logger from '../utils/logger';

export const resolvers = {
  Query: {
    async course(_: any, { courseId }: { courseId: number }) {
      logger.debug('Fetching course', { courseId });

      // Try cache first
      const cached = await cacheService.getCachedCourse(courseId);
      if (cached) {
        logger.debug('Course found in cache', { courseId });
        return cached;
      }

      // Get from DB
      let courseCache = await CourseCacheMetadata.findOne({ canvas_course_id: courseId });

      // Sync if not exists or expired
      if (!courseCache || courseCache.next_sync_at < new Date()) {
        logger.info('Course cache expired or missing, syncing...', { courseId });
        await syncService.syncCourse(courseId, false, false);
        courseCache = await CourseCacheMetadata.findOne({ canvas_course_id: courseId });
      }

      if (!courseCache) {
        throw new NotFoundError('Course');
      }

      const result = {
        id: courseCache.canvas_course_id,
        name: courseCache.canvas_data.name,
        course_code: courseCache.canvas_data.course_code,
        workflow_state: courseCache.canvas_data.workflow_state,
        canvas_data: { raw: JSON.stringify(courseCache.canvas_data) },
        modules: [], // Will be resolved by Course.modules resolver
        last_sync_at: courseCache.last_sync_at.toISOString(),
      };

      // Cache result
      await cacheService.setCachedCourse(courseId, result);

      return result;
    },

    async module(_: any, { moduleId }: { moduleId: number }) {
      logger.debug('Fetching module', { moduleId });

      // Try cache first
      const cached = await cacheService.getCachedParsedModule(moduleId);
      if (cached) {
        logger.debug('Parsed module found in cache', { moduleId });
        return cached;
      }

      // Get from DB
      const moduleCache = await ModuleCacheMetadata.findOne({ canvas_module_id: moduleId });
      if (!moduleCache) {
        throw new NotFoundError('Module');
      }

      // Get items
      const items = await ModuleItemCacheMetadata.find({
        canvas_module_id: moduleId,
      }).sort({ 'canvas_data.position': 1 });

      // Parse structure
      const parsedStructure = parserService.parseModuleItems(
        items.map((item) => item.canvas_data)
      );

      const result = {
        id: moduleCache.canvas_module_id,
        name: moduleCache.canvas_data.name,
        position: moduleCache.canvas_data.position,
        canvas_data: { raw: JSON.stringify(moduleCache.canvas_data) },
        parsed_structure: parsedStructure,
      };

      // Cache parsed result
      await cacheService.setCachedParsedModule(moduleId, result);

      return result;
    },

    async syncCourse(
      _: any,
      { courseId, forceRefresh = false, includeContent = false }: any
    ) {
      logger.info('Manual sync requested', { courseId, forceRefresh, includeContent });
      
      // Invalidate cache
      await cacheService.invalidateCourse(courseId);
      
      const stats = await syncService.syncCourse(courseId, forceRefresh, includeContent);
      
      return {
        ...stats,
        last_sync_at: stats.last_sync_at.toISOString(),
      };
    },
  },

  Course: {
    async modules(parent: any, _: any, context: any) {
      const courseId = parent.id;
      
      // Use dataloader if available
      if (context.loaders) {
        const modules = await ModuleCacheMetadata.find({ canvas_course_id: courseId })
          .sort({ 'canvas_data.position': 1 });
        
        return modules.map((m) => ({
          id: m.canvas_module_id,
          name: m.canvas_data.name,
          position: m.canvas_data.position,
          canvas_data: { raw: JSON.stringify(m.canvas_data) },
        }));
      }

      // Fallback without dataloader
      const modules = await ModuleCacheMetadata.find({ canvas_course_id: courseId })
        .sort({ 'canvas_data.position': 1 });

      return modules.map((m) => ({
        id: m.canvas_module_id,
        name: m.canvas_data.name,
        position: m.canvas_data.position,
        canvas_data: { raw: JSON.stringify(m.canvas_data) },
      }));
    },
  },

  Module: {
    async parsed_structure(parent: any, _: any) {
      // If already resolved, return it
      if (parent.parsed_structure) {
        return parent.parsed_structure;
      }

      // Otherwise fetch and parse
      const moduleId = parent.id;
      const items = await ModuleItemCacheMetadata.find({
        canvas_module_id: moduleId,
      }).sort({ 'canvas_data.position': 1 });

      return parserService.parseModuleItems(items.map((item) => item.canvas_data));
    },
  },
};
