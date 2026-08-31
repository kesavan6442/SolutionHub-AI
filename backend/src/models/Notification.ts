import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
  id?: string;
  userId: string;
  title: string;
  message: string;
  type: 'INFO' | 'JOIN_REQUEST' | 'MENTOR_REQUEST' | 'COLLABORATION' | 'PROJECT_UPDATE' | 'CHALLENGE_SOLVED';
  link?: string;
  read: boolean;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['INFO', 'JOIN_REQUEST', 'MENTOR_REQUEST', 'COLLABORATION', 'PROJECT_UPDATE', 'CHALLENGE_SOLVED'],
      default: 'INFO',
    },
    link: { type: String, default: '' },
    read: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

NotificationSchema.set('toJSON', {
  transform: (_doc: any, ret: any) => {
    if (ret._id) {
      ret.id = ret._id.toString();
      delete ret._id;
    }
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model<INotification>('Notification', NotificationSchema);
