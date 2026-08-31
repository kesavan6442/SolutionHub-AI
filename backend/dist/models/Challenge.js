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
const ChallengeSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, default: 'General' },
    subcategory: { type: String },
    location: { type: String, default: 'India' },
    priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
    status: { type: String, default: 'Reported' },
    submittedBy: { type: mongoose_1.Schema.Types.Mixed },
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
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});
exports.default = mongoose_1.default.model('Challenge', ChallengeSchema);
