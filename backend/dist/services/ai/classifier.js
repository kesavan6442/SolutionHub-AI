"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.classifyProblem = classifyProblem;
const CATEGORY_KEYWORDS = {
    'Water Management': ['water', 'tank', 'pump', 'pipeline', 'drainage', 'well', 'drinking', 'borewell', 'sewage', 'leak'],
    'Healthcare': ['hospital', 'doctor', 'medicine', 'health', 'clinic', 'disease', 'patient', 'medical', 'vaccine', 'telemedicine'],
    'Agriculture': ['crop', 'farm', 'farmer', 'irrigation', 'soil', 'pesticide', 'seed', 'harvest', 'fertilizer', 'monsoon'],
    'Waste Management': ['waste', 'garbage', 'trash', 'litter', 'recycling', 'dumping', 'sanitation', 'plastic', 'compost', 'segregation'],
    'Public Safety': ['light', 'dark', 'street', 'crime', 'camera', 'police', 'accident', 'safety', 'cctv', 'road', 'crossing'],
    'Education': ['school', 'teacher', 'student', 'classroom', 'books', 'tuition', 'education', 'learning', 'literacy', 'exam'],
    'Energy': ['power', 'electricity', 'solar', 'grid', 'outage', 'voltage', 'lamp', 'transformer', 'energy', 'battery'],
    'Transportation': ['bus', 'traffic', 'road', 'transport', 'pothole', 'bridge', 'transit', 'vehicle', 'commute'],
    'Infrastructure': ['building', 'bridge', 'construction', 'drain', 'canal', 'infrastructure', 'sidewalk', 'pavement'],
    'Women & Child Welfare': ['women', 'child', 'gender', 'safety', 'sanitary', 'maternal', 'daycare', 'childcare', 'nutrition'],
    'Rural Development': ['village', 'panchayat', 'rural', 'remote', 'access', 'connectivity', 'artisan', 'cottage'],
    'Environment': ['pollution', 'tree', 'air', 'forest', 'lake', 'river', 'carbon', 'smog', 'climate', 'green'],
};
function classifyProblem(text) {
    const lowerText = text.toLowerCase();
    const wordTokens = lowerText.match(/\b[a-z]{3,}\b/g) || [];
    let bestCategory = 'Other';
    let maxScore = 0;
    let matchedKeywords = [];
    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
        let score = 0;
        const currentMatches = [];
        for (const kw of keywords) {
            if (lowerText.includes(kw)) {
                score += 1;
                currentMatches.push(kw);
            }
        }
        if (score > maxScore) {
            maxScore = score;
            bestCategory = category;
            matchedKeywords = currentMatches;
        }
    }
    // Calculate confidence score (65% to 98%)
    const confidence = maxScore > 0
        ? Math.min(98, Math.max(65, 70 + maxScore * 7))
        : 60;
    // Extract general keywords from tokens
    const topKeywords = Array.from(new Set([...matchedKeywords, ...wordTokens.slice(0, 5)])).slice(0, 6);
    return {
        category: bestCategory,
        confidence,
        keywords: topKeywords.length > 0 ? topKeywords : ['community', 'challenge', 'solution'],
    };
}
