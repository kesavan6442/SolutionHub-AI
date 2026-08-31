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
const UserSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
UserSchema.set('toJSON', {
    transform: (_doc, ret) => {
        if (ret._id) {
            ret.id = ret._id.toString();
            delete ret._id;
        }
        delete ret.__v;
        delete ret.passwordHash;
        return ret;
    },
});
exports.default = mongoose_1.default.model('User', UserSchema);
