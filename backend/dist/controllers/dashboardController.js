"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAdminUsers = exports.getDashboardStats = void 0;
const Challenge_1 = __importDefault(require("../models/Challenge"));
const Project_1 = __importDefault(require("../models/Project"));
const User_1 = __importDefault(require("../models/User"));
const db_1 = require("../config/db");
const challengeController_1 = require("./challengeController");
const projectController_1 = require("./projectController");
const authController_1 = require("./authController");
const getDashboardStats = async (req, res) => {
    try {
        let challenges = db_1.isDbConnected ? await Challenge_1.default.find() : challengeController_1.inMemoryChallenges;
        let projects = db_1.isDbConnected ? await Project_1.default.find() : projectController_1.inMemoryProjects;
        let users = db_1.isDbConnected ? await User_1.default.find() : authController_1.inMemoryUsers;
        const totalChallenges = challenges.length;
        const verifiedChallenges = challenges.filter(c => c.status === 'Verified' || c.status === 'Matched' || c.status === 'Project_Active' || c.status === 'Resolved').length;
        const activeProjects = projects.filter(p => p.status !== 'Completed' && p.status !== 'Implemented').length;
        const completedProjects = projects.filter(p => p.status === 'Completed' || p.status === 'Implemented' || p.status === 'Resolved').length;
        const stateData = [
            { state: 'Tamil Nadu', challenges: 1284, projects: 312, completed: 185, impacted: 420000 },
            { state: 'Karnataka', challenges: 920, projects: 218, completed: 140, impacted: 310000 },
            { state: 'Maharashtra', challenges: 1100, projects: 265, completed: 162, impacted: 380000 },
            { state: 'Bihar', challenges: 780, projects: 189, completed: 95, impacted: 290000 },
            { state: 'Odisha', challenges: 540, projects: 132, completed: 78, impacted: 210000 },
            { state: 'Rajasthan', challenges: 680, projects: 160, completed: 88, impacted: 240000 },
        ];
        const categoryData = [
            { name: 'Water Management', value: 24, color: '#60a5fa' },
            { name: 'Healthcare', value: 18, color: '#a78bfa' },
            { name: 'Agriculture', value: 16, color: '#4ade80' },
            { name: 'Waste Management', value: 14, color: '#fb923c' },
            { name: 'Education', value: 10, color: '#f472b6' },
            { name: 'Energy', value: 9, color: '#facc15' },
            { name: 'Public Safety', value: 9, color: '#f87171' },
        ];
        const universities = [
            { id: 'u1', name: 'IIT Madras', location: 'Chennai, Tamil Nadu', projects: 24, matchScore: 94, logo: '🏛️' },
            { id: 'u2', name: 'BITS Pilani', location: 'Pilani, Rajasthan', projects: 18, matchScore: 89, logo: '🎓' },
            { id: 'u3', name: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu', projects: 21, matchScore: 86, logo: '🏫' },
            { id: 'u4', name: 'Anna University', location: 'Chennai, Tamil Nadu', projects: 35, matchScore: 91, logo: '🎓' },
            { id: 'u5', name: 'Amrita Vishwa Vidyapeetham', location: 'Coimbatore, Tamil Nadu', projects: 28, matchScore: 87, logo: '🏛️' },
        ];
        const topInnovators = users.slice(0, 5).map((u, i) => ({
            id: u.id || u._id,
            name: u.name,
            university: u.institution || u.organization || 'IIT Madras',
            score: u.innovationScore || 900 - i * 30,
            badge: i === 0 ? '🚀' : i === 1 ? '💡' : i === 2 ? '🏆' : '🌱',
        }));
        const aiModelInfo = {
            classifierModel: 'TF-IDF + SGD Log-Loss (Custom Trained)',
            classifierAccuracy: '63.7%',
            embeddingModel: 'Cosine TF Similarity Engine',
            llmModel: process.env.LLM_MODEL || 'SolutionHub Reasoning Engine',
            llmProvider: process.env.LLM_PROVIDER || 'Built-in Fallback',
            mlServiceUrl: process.env.PYTHON_ML_URL || 'http://127.0.0.1:8000',
            trainingDataset: '910 samples, 13 categories',
        };
        const aiStats = {
            totalAnalyses: challenges.length,
            mlClassifications: challenges.filter(c => c.aiClassification?.isCustomModel).length,
            fallbackClassifications: challenges.filter(c => !c.aiClassification?.isCustomModel).length,
            duplicatesDetected: challenges.filter(c => c.similarReportsCount > 0).length,
            avgConfidence: challenges.length > 0
                ? Math.round(challenges.reduce((sum, c) => sum + (c.aiClassification?.confidence || 85), 0) / challenges.length)
                : 85,
            avgMatchScore: projects.length > 0
                ? Math.round(projects.reduce((sum, p) => sum + (p.matchScore || 85), 0) / projects.length)
                : 85,
        };
        return res.status(200).json({
            success: true,
            stats: {
                totalChallenges,
                verifiedChallenges,
                activeProjects,
                completedProjects,
                universitiesCount: 85,
                industryPartnersCount: 120,
                studentsCount: users.length * 800 + 4200,
                peopleImpacted: 2400000,
            },
            stateData,
            categoryData,
            universities,
            topInnovators,
            recentChallenges: challenges.slice(0, 8),
            aiModelInfo,
            aiStats,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getDashboardStats = getDashboardStats;
const getAdminUsers = async (req, res) => {
    try {
        let users = db_1.isDbConnected ? await User_1.default.find().select('-passwordHash') : authController_1.inMemoryUsers;
        return res.status(200).json({ success: true, count: users.length, data: users });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getAdminUsers = getAdminUsers;
