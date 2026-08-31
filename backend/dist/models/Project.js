"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const ProjectSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
ProjectSchema.set('toJSON', {
    transform: (_doc, ret) => {
        if (ret._id) {
            ret.id = ret._id.toString();
            delete ret._id;
        }
        delete ret.__v;
        return ret;
    },
});
exports.default = mongoose_1.default.model('Project', ProjectSchema);
