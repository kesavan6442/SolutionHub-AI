import axios from 'axios';
import { classifyProblem as deterministicClassifier } from './classifier';

export interface MLPrediction {
  category: string;
  confidence: number;
  isCustomModel: boolean;
  algorithm: string;
}

const PYTHON_ML_URL = process.env.PYTHON_ML_URL || 'http://127.0.0.1:8000/predict';

export async function predictCategoryWithML(text: string): Promise<MLPrediction> {
  try {
    const response = await axios.post(
      PYTHON_ML_URL,
      { text },
      { timeout: 3000 }
    );

    if (response.data && response.data.category) {
      return {
        category: response.data.category,
        confidence: Math.round((response.data.confidence || 0.85) * 100),
        isCustomModel: true,
        algorithm: 'Custom Trained ML (TF-IDF + SGD Log-Loss)',
      };
    }
  } catch (error: any) {
    console.warn(`Python ML Service Notice: ${error.message}. Using built-in fallback classifier.`);
  }

  // Graceful fallback to deterministic keyword classifier
  const fallback = deterministicClassifier(text);
  return {
    category: fallback.category,
    confidence: fallback.confidence,
    isCustomModel: false,
    algorithm: 'Keyword Fallback Classifier',
  };
}
