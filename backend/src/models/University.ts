import mongoose, { Schema, Document } from 'mongoose';

export interface IUniversity extends Document {
  id?: string;
  name: string;
  code: string;
  location: string;
  state: string;
  website?: string;
  logo?: string;
  departments: string[];
  ranking?: number;
  establishedYear?: number;
  stats?: {
    activeProjectsCount: number;
    completedProjectsCount: number;
    studentsCount: number;
    facultyCount: number;
    industryPartnersCount: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const UniversitySchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    location: { type: String, required: true },
    state: { type: String, required: true },
    website: { type: String, default: '' },
    logo: { type: String, default: '🏛️' },
    departments: [{ type: String }],
    ranking: { type: Number, default: 1 },
    establishedYear: { type: Number, default: 1960 },
    stats: {
      activeProjectsCount: { type: Number, default: 0 },
      completedProjectsCount: { type: Number, default: 0 },
      studentsCount: { type: Number, default: 0 },
      facultyCount: { type: Number, default: 0 },
      industryPartnersCount: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  }
);

UniversitySchema.set('toJSON', {
  transform: (_doc: any, ret: any) => {
    if (ret._id) {
      ret.id = ret._id.toString();
      delete ret._id;
    }
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model<IUniversity>('University', UniversitySchema);
