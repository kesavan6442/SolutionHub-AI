"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeChallenge = analyzeChallenge;
const mlClassifier_1 = require("./mlClassifier");
const embeddingProvider_1 = require("./embeddingProvider");
const llmProvider_1 = require("./llmProvider");
const projectMatcher_1 = require("./projectMatcher");
async function analyzeChallenge(title, description, location, existingChallenges = [], existingProjects = []) {
    const textInput = `${title} ${description}`;
    // 1. Custom ML Classifier
    const classification = await (0, mlClassifier_1.predictCategoryWithML)(textInput);
    // 2. Embedding Cosine Similarity Duplicate Detection
    const duplicateCheck = (0, embeddingProvider_1.calculateDuplicateScore)(title, description, existingChallenges);
    // 3. LLM Root Cause Analysis
    const rootCause = await (0, llmProvider_1.generateLLMRootCause)(title, description, classification.category);
    // 4. Project Matchmaking using Embedding + Skill Overlap
    const matchedProjects = (0, projectMatcher_1.matchProjectsForChallenge)({
        title,
        description,
        category: classification.category,
        technologies: rootCause.suggestedInterventions,
    }, existingProjects);
    let priority = 'MEDIUM';
    if (rootCause.impactScore >= 90) {
        priority = 'CRITICAL';
    }
    else if (rootCause.impactScore >= 80) {
        priority = 'HIGH';
    }
    else if (rootCause.impactScore <= 60) {
        priority = 'LOW';
    }
    return {
        classification,
        duplicateCheck,
        rootCause,
        matchedProjects,
        feasibilityScore: rootCause.feasibilityScore,
        impactScore: rootCause.impactScore,
        priority,
        analyzedAt: new Date().toISOString(),
    };
}
