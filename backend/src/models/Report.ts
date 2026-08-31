import mongoose, { Document, Schema } from 'mongoose';

export interface IReport extends Document {
  title: string;
  description: string;
  category?: string;
  location?: string;
  submittedBy?: mongoose.Types.ObjectId | string;
  status: 'Pending' | 'Analyzed' | 'Converted_To_Challenge' | 'Rejected';
  aiAnalysis?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String },
  location: { type: String },
  submittedBy: { type: Schema.Types.Mixed },
  status: { 
    type: String, 
    enum: ['Pending', 'Analyzed', 'Converted_To_Challenge', 'Rejected'], 
    default: 'Pending' 
  },
  aiAnalysis: { type: Schema.Types.Mixed },
}, { timestamps: true });

ReportSchema.set('toJSON', {
  transform: (doc, ret: any) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model<IReport>('Report', ReportSchema);
