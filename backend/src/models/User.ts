import mongoose, { Schema, Document } from 'mongoose';

export type UserRole = 'STUDENT' | 'FACULTY' | 'UNIVERSITY_ADMIN' | 'INDUSTRY' | 'ADMIN' | 'CITIZEN';

export interface IUser extends Document {
  id?: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  institution?: string;
  universityId?: string;
  department?: string;
  year?: string;
  organization?: string;
  companyName?: string;
  industryDomain?: string[];
  skills?: string[];
  interests?: string[];
  technologies?: string[];
  expertise?: string[];
  researchAreas?: string[];
  bio?: string;
  avatar?: string;
  innovationScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['STUDENT', 'FACULTY', 'UNIVERSITY_ADMIN', 'INDUSTRY', 'ADMIN', 'CITIZEN'],
      default: 'CITIZEN',
    },
    institution: { type: String, trim: true },
    universityId: { type: String, trim: true },
    department: { type: String, trim: true },
    year: { type: String, trim: true },
    organization: { type: String, trim: true },
    companyName: { type: String, trim: true },
    industryDomain: [{ type: String }],
    skills: [{ type: String }],
    interests: [{ type: String }],
    technologies: [{ type: String }],
    expertise: [{ type: String }],
    researchAreas: [{ type: String }],
    bio: { type: String, default: '' },
    avatar: { type: String, default: '' },
    innovationScore: { type: Number, default: 100 },
  },
  {
    timestamps: true,
  }
);

UserSchema.set('toJSON', {
  transform: (_doc: any, ret: any) => {
    if (ret._id) {
      ret.id = ret._id.toString();
      delete ret._id;
    }
    delete ret.__v;
    delete ret.passwordHash;
    return ret;
  },
});

export default mongoose.model<IUser>('User', UserSchema);
