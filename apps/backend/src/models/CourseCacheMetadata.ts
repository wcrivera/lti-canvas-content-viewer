// ============================================================================
// COURSE CACHE METADATA MODEL
// ============================================================================

import mongoose, { Schema, Document } from 'mongoose';
import { ICanvasCourse } from '@lti-canvas/shared-types';

export interface ICourseCacheMetadataDocument extends Document {
  canvas_course_id: number;
  last_sync_at: Date;
  next_sync_at: Date;
  sync_status: 'pending' | 'syncing' | 'completed' | 'error';
  sync_error?: string;
  canvas_data: ICanvasCourse;
}

const CourseCacheMetadataSchema = new Schema<ICourseCacheMetadataDocument>({
  canvas_course_id: {
    type: Number,
    required: true,
    unique: true,
    index: true,
  },
  last_sync_at: {
    type: Date,
    default: Date.now,
  },
  next_sync_at: {
    type: Date,
    required: true,
    index: true,
  },
  sync_status: {
    type: String,
    enum: ['pending', 'syncing', 'completed', 'error'],
    default: 'pending',
    index: true,
  },
  sync_error: {
    type: String,
  },
  canvas_data: {
    type: Schema.Types.Mixed,
    required: true,
  },
}, {
  timestamps: true,
});

export const CourseCacheMetadata = mongoose.model<ICourseCacheMetadataDocument>(
  'CourseCacheMetadata',
  CourseCacheMetadataSchema
);
