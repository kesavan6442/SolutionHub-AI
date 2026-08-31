"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.predictCategoryWithML = predictCategoryWithML;
const axios_1 = __importDefault(require("axios"));
const classifier_1 = require("./classifier");
const PYTHON_ML_URL = process.env.PYTHON_ML_URL || 'http://127.0.0.1:8000/predict';
async function predictCategoryWithML(text) {
    try {
        const response = await axios_1.default.post(PYTHON_ML_URL, { text }, { timeout: 3000 });
        if (response.data && response.data.category) {
            return {
                category: response.data.category,
                confidence: Math.round((response.data.confidence || 0.85) * 100),
                isCustomModel: true,
                algorithm: 'Custom Trained ML (TF-IDF + SGD Log-Loss)',
            };
        }
    }
    catch (error) {
        console.warn(`Python ML Service Notice: ${error.message}. Using built-in fallback classifier.`);
    }
    // Graceful fallback to deterministic keyword classifier
    const fallback = (0, classifier_1.classifyProblem)(text);
    return {
        category: fallback.category,
        confidence: fallback.confidence,
        isCustomModel: false,
        algorithm: 'Keyword Fallback Classifier',
    };
}
