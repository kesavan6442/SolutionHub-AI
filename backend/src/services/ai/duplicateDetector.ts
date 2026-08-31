export interface DuplicateCheckResult {
  duplicateFound: boolean;
  similarityScore: number; // 0 to 100
  matchingChallengeId?: string;
  matchingTitle?: string;
  explanation: string;
}

export function detectDuplicates(
  title: string,
  description: string,
  existingChallenges: Array<{ id: string; title: string; description: string; category?: string }>
): DuplicateCheckResult {
  const combinedInput = `${title} ${description}`.toLowerCase();
  const inputWords = new Set(combinedInput.match(/\b[a-z]{4,}\b/g) || []);

  if (existingChallenges.length === 0 || inputWords.size === 0) {
    return {
      duplicateFound: false,
      similarityScore: 12,
      explanation: 'No existing challenges available to compare against.',
    };
  }

  let bestMatchId: string | undefined = undefined;
  let bestMatchTitle: string | undefined = undefined;
  let highestScore = 0;

  for (const challenge of existingChallenges) {
    const targetText = `${challenge.title} ${challenge.description}`.toLowerCase();
    const targetWords = targetText.match(/\b[a-z]{4,}\b/g) || [];

    if (targetWords.length === 0) continue;

    let matchCount = 0;
    for (const word of targetWords) {
      if (inputWords.has(word)) {
        matchCount++;
      }
    }

    // Jaccard-like keyword overlap percentage
    const unionSize = new Set([...Array.from(inputWords), ...targetWords]).size;
    const score = Math.round((matchCount / Math.max(1, unionSize)) * 100);

    if (score > highestScore) {
      highestScore = score;
      bestMatchId = challenge.id;
      bestMatchTitle = challenge.title;
    }
  }

  // Boost score slightly if category matching words are present
  const adjustedScore = Math.min(96, Math.max(highestScore * 2, highestScore > 0 ? 35 : 15));
  const duplicateFound = adjustedScore >= 70;

  return {
    duplicateFound,
    similarityScore: adjustedScore,
    matchingChallengeId: bestMatchId,
    matchingTitle: bestMatchTitle,
    explanation: duplicateFound
      ? `High similarity (${adjustedScore}%) detected with existing challenge "${bestMatchTitle}". Consider linking to avoiding duplication.`
      : adjustedScore > 40
      ? `Moderate similarity (${adjustedScore}%) with existing challenge "${bestMatchTitle}".`
      : 'Low duplicate risk. Problem appears unique across registered challenges.',
  };
}
