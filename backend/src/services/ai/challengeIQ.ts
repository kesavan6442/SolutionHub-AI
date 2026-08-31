import { predictCategoryWithML, MLPrediction } from './mlClassifier';
import { calculateDuplicateScore, EmbeddingSimilarityResult } from './embeddingProvider';
import { generateLLMRootCause, LLMRootCauseAnalysis } from './llmProvider';
import { matchProjectsForChallenge, ProjectMatchResult } from './projectMatcher';

export interface ComprehensiveChallengeIQAnalysis {
  classification: MLPrediction;
  duplicateCheck: EmbeddingSimilarityResult;
  rootCause: LLMRootCauseAnalysis;
  matchedProjects: ProjectMatchResult[];
  feasibilityScore: number;
  impactScore: number;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  analyzedAt: string;
}

export async function analyzeChallenge(
  title: string,
  description: string,
  location?: string,
  existingChallenges: Array<any> = [],
  existingProjects: Array<any> = []
): Promise<ComprehensiveChallengeIQAnalysis> {
  const textInput = `${title} ${description}`;

  // 1. Custom ML Classifier
  const classification = await predictCategoryWithML(textInput);

  // 2. Embedding Cosine Similarity Duplicate Detection
  const duplicateCheck = calculateDuplicateScore(title, description, existingChallenges);

  // 3. LLM Root Cause Analysis
  const rootCause = await generateLLMRootCause(title, description, classification.category);

  // 4. Project Matchmaking using Embedding + Skill Overlap
  const matchedProjects = matchProjectsForChallenge(
    {
      title,
      description,
      category: classification.category,
      technologies: rootCause.suggestedInterventions,
    },
    existingProjects
  );

  let priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'MEDIUM';
  if (rootCause.impactScore >= 90) {
    priority = 'CRITICAL';
  } else if (rootCause.impactScore >= 80) {
    priority = 'HIGH';
  } else if (rootCause.impactScore <= 60) {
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
