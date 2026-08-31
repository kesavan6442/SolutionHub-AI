export interface EmbeddingSimilarityResult {
  similarityScore: number; // 0 to 100
  isDuplicate: boolean;
  explanation: string;
}

export function generateTextVector(text: string): Record<string, number> {
  const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const freqMap: Record<string, number> = {};
  for (const word of words) {
    freqMap[word] = (freqMap[word] || 0) + 1;
  }

  // Normalize frequency
  const total = words.length || 1;
  const vector: Record<string, number> = {};
  for (const word in freqMap) {
    vector[word] = freqMap[word] / total;
  }
  return vector;
}

export function computeCosineSimilarity(textA: string, textB: string): number {
  const vecA = generateTextVector(textA);
  const vecB = generateTextVector(textB);

  const allWords = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  if (allWords.size === 0) return 0;

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const word of allWords) {
    const valA = vecA[word] || 0;
    const valB = vecB[word] || 0;
    dotProduct += valA * valB;
    normA += valA * valA;
    normB += valB * valB;
  }

  if (normA === 0 || normB === 0) return 0;
  const similarity = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  return Math.round(similarity * 100);
}

export function calculateDuplicateScore(
  newTitle: string,
  newDescription: string,
  existingChallenges: Array<{ id: string; title: string; description: string }>
): EmbeddingSimilarityResult {
  const newText = `${newTitle} ${newDescription}`;

  let maxScore = 0;
  let matchedTitle = '';

  for (const challenge of existingChallenges) {
    const existingText = `${challenge.title} ${challenge.description}`;
    const score = computeCosineSimilarity(newText, existingText);
    if (score > maxScore) {
      maxScore = score;
      matchedTitle = challenge.title;
    }
  }

  const isDuplicate = maxScore >= 65;

  return {
    similarityScore: maxScore,
    isDuplicate,
    explanation: isDuplicate
      ? `High semantic similarity (${maxScore}%) detected with existing challenge "${matchedTitle}".`
      : maxScore > 35
      ? `Moderate similarity (${maxScore}%) with existing challenge "${matchedTitle}".`
      : `Low duplicate risk (${maxScore}% similarity). Problem appears unique across registered challenges.`,
  };
}
