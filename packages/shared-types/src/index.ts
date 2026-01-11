// ============================================================================
// SHARED TYPES - Index
// ============================================================================

// Canvas API types (sin modificar)
export * from './canvas';

// Application types
export * from './app';

// Re-exports convenientes
export type {
  ICanvasCourse,
  ICanvasModule,
  ICanvasModuleItem,
  ICanvasPage,
  ICanvasQuiz,
  ICanvasAssignment,
} from './canvas';

export type {
  ICourseCacheMetadata,
  IModuleCacheMetadata,
  IModuleItemCacheMetadata,
  IParsedModuleStructure,
  IClassGroup,
  ILTISession,
  IApiResponse,
  IPaginationParams,
  IPaginatedResponse,
  ICacheOptions,
  ISyncConfig,
  ISyncStats,
  ICanvasAPIConfig,
  ICanvasPaginatedResponse,
} from './app';
