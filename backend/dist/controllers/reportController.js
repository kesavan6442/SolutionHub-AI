"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReports = exports.createReport = exports.inMemoryReports = void 0;
const Report_1 = __importDefault(require("../models/Report"));
const Challenge_1 = __importDefault(require("../models/Challenge"));
const db_1 = require("../config/db");
const challengeIQ_1 = require("../services/ai/challengeIQ");
const challengeController_1 = require("./challengeController");
const projectController_1 = require("./projectController");
exports.inMemoryReports = [];
const createReport = async (req, res) => {
    try {
        const { title, description, category, location, submittedBy } = req.body;
        if (!description) {
            return res.status(400).json({ success: false, message: 'Description is required' });
        }
        const problemTitle = title || description.slice(0, 50) + (description.length > 50 ? '...' : '');
        const existingChallenges = db_1.isDbConnected ? await Challenge_1.default.find() : challengeController_1.inMemoryChallenges;
        const existingProjects = projectController_1.inMemoryProjects;
        // ChallengeIQ Engine Analysis (ML + Embeddings + LLM)
        const aiAnalysis = await (0, challengeIQ_1.analyzeChallenge)(problemTitle, description, location, existingChallenges, existingProjects);
        const reportData = {
            title: problemTitle,
            description,
            category: category || aiAnalysis.classification.category,
            location: location || 'India',
            submittedBy,
            status: 'Analyzed',
            aiAnalysis,
            createdAt: new Date(),
        };
        let newReport;
        if (db_1.isDbConnected) {
            newReport = await Report_1.default.create(reportData);
            await Challenge_1.default.create({
                title: problemTitle,
                description,
                category: reportData.category,
                location: reportData.location,
                priority: aiAnalysis.priority,
                status: 'AI_Analyzed',
                rootCause: aiAnalysis.rootCause.rootCause,
                technologies: aiAnalysis.rootCause.suggestedInterventions,
                requiredSkills: [reportData.category, 'IoT', 'Data Analytics'],
                feasibilityScore: aiAnalysis.feasibilityScore,
                impactScore: aiAnalysis.impactScore,
                similarReportsCount: aiAnalysis.duplicateCheck.isDuplicate ? 1 : 0,
                aiClassification: aiAnalysis.classification,
                affectedPopulation: Math.floor(Math.random() * 3000) + 1000,
                estimatedCost: '₹25,000 – ₹50,000',
                timeline: '8 weeks',
            });
        }
        else {
            const id = `rep-${exports.inMemoryReports.length + 1}`;
            newReport = { id, _id: id, ...reportData };
            exports.inMemoryReports.unshift(newReport);
            const challengeId = String(challengeController_1.inMemoryChallenges.length + 1);
            challengeController_1.inMemoryChallenges.unshift({
                id: challengeId,
                _id: challengeId,
                title: problemTitle,
                description,
                category: reportData.category,
                location: reportData.location,
                priority: aiAnalysis.priority,
                status: 'AI_Analyzed',
                rootCause: aiAnalysis.rootCause.rootCause,
                technologies: aiAnalysis.rootCause.suggestedInterventions,
                requiredSkills: [reportData.category, 'IoT', 'Data Analytics'],
                feasibilityScore: aiAnalysis.feasibilityScore,
                impactScore: aiAnalysis.impactScore,
                similarReportsCount: aiAnalysis.duplicateCheck.isDuplicate ? 1 : 0,
                affectedPopulation: Math.floor(Math.random() * 3000) + 1000,
                estimatedCost: '₹25,000 – ₹50,000',
                timeline: '8 weeks',
                createdAt: new Date(),
                universityMatch: 88,
                facultyMatch: 85,
                studentMatch: 90,
                industryMatch: 82,
            });
        }
        return res.status(201).json({
            success: true,
            message: 'Report submitted and analyzed by ChallengeIQ Hybrid AI',
            report: newReport,
            aiAnalysis,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.createReport = createReport;
const getReports = async (req, res) => {
    try {
        if (db_1.isDbConnected) {
            const reports = await Report_1.default.find().sort({ createdAt: -1 });
            return res.status(200).json({ success: true, count: reports.length, data: reports });
        }
        else {
            return res.status(200).json({ success: true, count: exports.inMemoryReports.length, data: exports.inMemoryReports });
        }
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getReports = getReports;
