import mongoose, { Schema, Document } from 'mongoose';

export type ProjectStatus = 'PROPOSED' | 'PENDING_APPROVAL' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED' | 'REJECTED';

export interface IMilestone {
  id?: string;
  title: string;
  completed: boolean;
  dueDate?: string;
}

export interface IJoinRequest {
  id?: string;
  studentId: string;
  name: string;
  email: string;
  skills: string[];
  department?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  message?: string;
  requestedAt: Date;
}

export interface ICollaborationRequest {
  id?: string;
  partnerId: string;
  companyName: string;
  offerDetails: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestedAt: Date;
}

export interface IProjectOutcome {
  description: string;
  implementationDetails?: string;
  impact: string;
  beneficiaries: number;
  costSaved?: string;
  timeSaved?: string;
  evidenceUrl?: string;
  completionDate: Date;
}

export interface IProject extends Document {
  id?: string;
  title: string;
  description: string;
  challengeId?: string;
  universityId?: string;
  universityName?: string;
  createdBy?: string;
  students: Array<{
    studentId: string;
    name: string;
    email: string;
    department?: string;
    roleInProject?: string;
  }>;
  facultyMentorId?: string;
  facultyMentorName?: string;
  industryPartnerId?: string;
  industryPartnerName?: string;
  requiredSkills: string[];
  technologies: string[];
  category: string;
  location: string;
  status: ProjectStatus;
  progress: number;
  milestones: IMilestone[];
  joinRequests: IJoinRequest[];
  collaborationRequests: ICollaborationRequest[];
  aiMatchScore: number;
  outcomes?: IProjectOutcome;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    challengeId: { type: String, trim: true },
    universityId: { type: String, trim: true },
    universityName: { type: String, default: 'IIT Madras' },
    createdBy: { type: String, trim: true },
    students: [
      {
        studentId: String,
        name: String,
        email: String,
        department: String,
        roleInProject: { type: String, default: 'Developer' },
      },
    ],
    facultyMentorId: { type: String, trim: true },
    facultyMentorName: { type: String, trim: true },
    industryPartnerId: { type: String, trim: true },
    industryPartnerName: { type: String, trim: true },
    requiredSkills: [{ type: String }],
    technologies: [{ type: String }],
    category: { type: String, required: true },
    location: { type: String, default: 'Tamil Nadu' },
    status: {
      type: String,
      enum: ['PROPOSED', 'PENDING_APPROVAL', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'REJECTED'],
      default: 'ACTIVE',
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    milestones: [
      {
        title: String,
        completed: { type: Boolean, default: false },
        dueDate: String,
      },
    ],
    joinRequests: [
      {
        studentId: String,
        name: String,
        email: String,
        skills: [String],
        department: String,
        status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' },
        message: String,
        requestedAt: { type: Date, default: Date.now },
      },
    ],
    collaborationRequests: [
      {
        partnerId: String,
        companyName: String,
        offerDetails: String,
        status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' },
        requestedAt: { type: Date, default: Date.now },
      },
    ],
    aiMatchScore: { type: Number, default: 85 },
    outcomes: {
      description: String,
      implementationDetails: String,
      impact: String,
      beneficiaries: { type: Number, default: 0 },
      costSaved: String,
      timeSaved: String,
      evidenceUrl: String,
      completionDate: Date,
    },
  },
  {
    timestamps: true,
  }
);

ProjectSchema.set('toJSON', {
  transform: (_doc: any, ret: any) => {
    if (ret._id) {
      ret.id = ret._id.toString();
      delete ret._id;
    }
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model<IProject>('Project', ProjectSchema);
