import mongoose, { Document, Schema } from 'mongoose';

export interface IChallenge extends Document {
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  location: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: string;
  submittedBy?: mongoose.Types.ObjectId | string;
  tags?: string[];
  technologies?: string[];
  requiredSkills?: string[];
  rootCause?: string;
  aiClassification?: {
    category: string;
    confidence: number;
    keywords: string[];
  };
  aiConfidence?: number;
  feasibilityScore?: number;
  impactScore?: number;
  similarReportsCount?: number;
  affectedPopulation?: number;
  estimatedCost?: string;
  timeline?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ChallengeSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, default: 'General' },
  subcategory: { type: String },
  location: { type: String, default: 'India' },
  priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
  status: { type: String, default: 'Reported' },
  submittedBy: { type: Schema.Types.Mixed },
  tags: [{ type: String }],
  technologies: [{ type: String }],
  requiredSkills: [{ type: String }],
  rootCause: { type: String },
  aiClassification: {
    category: { type: String },
    confidence: { type: Number },
    keywords: [{ type: String }]
  },
  aiConfidence: { type: Number, default: 85 },
  feasibilityScore: { type: Number, default: 80 },
  impactScore: { type: Number, default: 85 },
  similarReportsCount: { type: Number, default: 0 },
  affectedPopulation: { type: Number, default: 500 },
  estimatedCost: { type: String, default: '₹25,000 – ₹50,000' },
  timeline: { type: String, default: '8 weeks' },
}, { timestamps: true });

ChallengeSchema.set('toJSON', {
  transform: (doc, ret: any) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model<IChallenge>('Challenge', ChallengeSchema);
