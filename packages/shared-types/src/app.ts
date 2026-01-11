// ============================================================================
// APPLICATION TYPES - Tipos de nuestra aplicación
// ============================================================================

import { ICanvasCourse, ICanvasModule, ICanvasModuleItem, ICanvasPage, ICanvasQuiz } from './canvas';

/**
 * Metadata de caché para Course
 */
export interface ICourseCacheMetadata {
  _id: string; // MongoDB ObjectId
  canvas_course_id: number;
  last_sync_at: Date;
  next_sync_at: Date;
  sync_status: 'pending' | 'syncing' | 'completed' | 'error';
  sync_error?: string;
  canvas_data: ICanvasCourse; // ⭐ Data original de Canvas sin modificar
}

/**
 * Metadata de caché para Module
 */
export interface IModuleCacheMetadata {
  _id: string;
  canvas_course_id: number;
  canvas_module_id: number;
  last_sync_at: Date;
  canvas_data: ICanvasModule; // ⭐ Data original de Canvas sin modificar
}

/**
 * Metadata de caché para Module Item
 */
export interface IModuleItemCacheMetadata {
  _id: string;
  canvas_course_id: number;
  canvas_module_id: number;
  canvas_item_id: number;
  last_sync_at: Date;
  canvas_data: ICanvasModuleItem; // ⭐ Data original de Canvas sin modificar
  
  // Contenido cacheado (opcional)
  content_cache?: {
    cached_at: Date;
    data: ICanvasPage | ICanvasQuiz; // Sin modificar
  };
}

/**
 * Estructura parseada para la UI
 * Esta es la ÚNICA transformación que hacemos: organizar items por categoría
 */
export interface IParsedModuleStructure {
  clases: IClassGroup[];
  ayudantias: IClassGroup[];
  ejercicios: IClassGroup[];
}

/**
 * Grupo de recursos (Clase, Ayudantía o Ejercicio)
 */
export interface IClassGroup {
  canvas_item: ICanvasModuleItem; // ⭐ Referencia al item original
  title: string;
  category: 'clases' | 'ayudantias' | 'ejercicios';
  resources: {
    diapositivas: ICanvasModuleItem[];
    videos: ICanvasModuleItem[];
    quizzes: ICanvasModuleItem[];
  };
}

/**
 * LTI Session
 */
export interface ILTISession {
  _id: string;
  session_token: string;
  user_id: string; // Canvas user ID
  user_name: string;
  course_id: string; // Canvas course ID
  role: 'Instructor' | 'Learner';
  status: 'active' | 'expired';
  expires_at: Date;
  created_at: Date;
  last_activity: Date;
}

/**
 * Respuesta API estándar
 */
export interface IApiResponse<T = any> {
  ok: boolean;
  data?: T;
  message?: string;
  error?: string;
}

/**
 * Parámetros de paginación
 */
export interface IPaginationParams {
  page: number;
  limit: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

/**
 * Respuesta paginada
 */
export interface IPaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

/**
 * Opciones de caché
 */
export interface ICacheOptions {
  ttl?: number; // Segundos
  refresh?: boolean; // Forzar refresh
}

/**
 * Configuración de sincronización
 */
export interface ISyncConfig {
  course_id: number;
  force_refresh: boolean;
  include_content: boolean; // Cachear contenido de páginas/quizzes
}

/**
 * Estadísticas de sincronización
 */
export interface ISyncStats {
  course_id: number;
  modules_synced: number;
  items_synced: number;
  content_cached: number;
  duration_ms: number;
  errors: string[];
  last_sync_at: Date;
}

/**
 * Configuración de Canvas API
 */
export interface ICanvasAPIConfig {
  base_url: string;
  access_token: string;
  rate_limit: number;
  retry_attempts: number;
  timeout_ms: number;
}

/**
 * Respuesta de Canvas API con paginación
 */
export interface ICanvasPaginatedResponse<T> {
  data: T[];
  next_page?: string;
  prev_page?: string;
  first_page?: string;
  last_page?: string;
  current_page: number;
  total_pages: number;
}
