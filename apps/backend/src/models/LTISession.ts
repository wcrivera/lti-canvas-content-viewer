// ============================================================================
// LTI SESSION MODEL
// ============================================================================

import mongoose, { Schema, Document } from 'mongoose';

export interface ILTISessionDocument extends Document {
  session_token: string;
  user_id: string;
  user_name: string;
  course_id: string;
  role: 'Instructor' | 'Learner';
  status: 'active' | 'expired';
  expires_at: Date;
  created_at: Date;
  last_activity: Date;
}

const LTISessionSchema = new Schema<ILTISessionDocument>({
  session_token: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  user_id: {
    type: String,
    required: true,
    index: true,
  },
  user_name: {
    type: String,
    required: true,
  },
  course_id: {
    type: String,
    required: true,
    index: true,
  },
  role: {
    type: String,
    enum: ['Instructor', 'Learner'],
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'expired'],
    default: 'active',
    index: true,
  },
  expires_at: {
    type: Date,
    required: true,
    index: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  last_activity: {
    type: Date,
    default: Date.now,
  },
});

// Compound indexes
LTISessionSchema.index({ user_id: 1, course_id: 1 });
LTISessionSchema.index({ session_token: 1, status: 1 });

// TTL index - auto-delete expired sessions after 24 hours
LTISessionSchema.index({ expires_at: 1 }, { expireAfterSeconds: 86400 });

export const LTISession = mongoose.model<ILTISessionDocument>('LTISession', LTISessionSchema);
