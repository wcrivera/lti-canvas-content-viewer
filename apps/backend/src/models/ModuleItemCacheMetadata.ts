// ============================================================================
// MODULE ITEM CACHE METADATA MODEL
// ============================================================================

import mongoose, { Schema, Document } from 'mongoose';
import { ICanvasModuleItem, ICanvasPage, ICanvasQuiz } from '@lti-canvas/shared-types';

export interface IModuleItemCacheMetadataDocument extends Document {
  canvas_course_id: number;
  canvas_module_id: number;
  canvas_item_id: number;
  last_sync_at: Date;
  canvas_data: ICanvasModuleItem;
  content_cache?: {
    cached_at: Date;
    data: ICanvasPage | ICanvasQuiz;
  };
}

const ModuleItemCacheMetadataSchema = new Schema<IModuleItemCacheMetadataDocument>({
  canvas_course_id: {
    type: Number,
    required: true,
    index: true,
  },
  canvas_module_id: {
    type: Number,
    required: true,
    index: true,
  },
  canvas_item_id: {
    type: Number,
    required: true,
    unique: true,
    index: true,
  },
  last_sync_at: {
    type: Date,
    default: Date.now,
  },
  canvas_data: {
    type: Schema.Types.Mixed,
    required: true,
  },
  content_cache: {
    cached_at: Date,
    data: Schema.Types.Mixed,
  },
}, {
  timestamps: true,
});

// Compound indexes
ModuleItemCacheMetadataSchema.index({ canvas_course_id: 1, canvas_module_id: 1 });
ModuleItemCacheMetadataSchema.index({ canvas_module_id: 1, 'canvas_data.position': 1 });

export const ModuleItemCacheMetadata = mongoose.model<IModuleItemCacheMetadataDocument>(
  'ModuleItemCacheMetadata',
  ModuleItemCacheMetadataSchema
);
