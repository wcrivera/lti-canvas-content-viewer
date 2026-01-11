// ============================================================================
// MODULE CACHE METADATA MODEL
// ============================================================================

import mongoose, { Schema, Document } from 'mongoose';
import { ICanvasModule } from '@lti-canvas/shared-types';

export interface IModuleCacheMetadataDocument extends Document {
  canvas_course_id: number;
  canvas_module_id: number;
  last_sync_at: Date;
  canvas_data: ICanvasModule;
}

const ModuleCacheMetadataSchema = new Schema<IModuleCacheMetadataDocument>({
  canvas_course_id: {
    type: Number,
    required: true,
    index: true,
  },
  canvas_module_id: {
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
}, {
  timestamps: true,
});

// Compound index
ModuleCacheMetadataSchema.index({ canvas_course_id: 1, canvas_module_id: 1 });

export const ModuleCacheMetadata = mongoose.model<IModuleCacheMetadataDocument>(
  'ModuleCacheMetadata',
  ModuleCacheMetadataSchema
);
