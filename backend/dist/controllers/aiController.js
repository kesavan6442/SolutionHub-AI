"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeFullChallenge = exports.matchProjects = exports.rootCause = exports.checkDuplicates = exports.classify = void 0;
const classifier_1 = require("../services/ai/classifier");
const duplicateDetector_1 = require("../services/ai/duplicateDetector");
const rootCauseAnalyzer_1 = require("../services/ai/rootCauseAnalyzer");
const projectMatcher_1 = require("../services/ai/projectMatcher");
const challengeIQ_1 = require("../services/ai/challengeIQ");
const Challenge_1 = __importDefault(require("../models/Challenge"));
const db_1 = require("../config/db");
const challengeController_1 = require("./challengeController");
const projectController_1 = require("./projectController");
const classify = async (req, res) => {
    try {
        const { text } = req.body;
        if (!text)
            return res.status(400).json({ success: false, message: 'Text input required' });
        const result = (0, classifier_1.classifyProblem)(text);
        return res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.classify = classify;
const checkDuplicates = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title && !description)
            return res.status(400).json({ success: false, message: 'Title or description required' });
        const existing = db_1.isDbConnected ? await Challenge_1.default.find() : challengeController_1.inMemoryChallenges;
        const result = (0, duplicateDetector_1.detectDuplicates)(title || '', description || '', existing);
        return res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.checkDuplicates = checkDuplicates;
const rootCause = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        if (!description)
            return res.status(400).json({ success: false, message: 'Description required' });
        const result = (0, rootCauseAnalyzer_1.analyzeRootCause)(title || 'Problem', description, category || 'General');
        return res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.rootCause = rootCause;
const matchProjects = async (req, res) => {
    try {
        const { title, description, category, requiredSkills, technologies } = req.body;
        const matches = (0, projectMatcher_1.matchProjectsForChallenge)({ title: title || 'Challenge', description: description || '', category, requiredSkills, technologies }, projectController_1.inMemoryProjects);
        return res.status(200).json({ success: true, data: matches });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.matchProjects = matchProjects;
const analyzeFullChallenge = async (req, res) => {
    try {
        const { title, description, location } = req.body;
        if (!description)
            return res.status(400).json({ success: false, message: 'Description required' });
        const existingChallenges = db_1.isDbConnected ? await Challenge_1.default.find() : challengeController_1.inMemoryChallenges;
        const result = (0, challengeIQ_1.analyzeChallenge)(title || description.slice(0, 40), description, location, existingChallenges, projectController_1.inMemoryProjects);
        return res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.analyzeFullChallenge = analyzeFullChallenge;
