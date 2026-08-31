import { Request, Response } from 'express';
import { classifyProblem } from '../services/ai/classifier';
import { detectDuplicates } from '../services/ai/duplicateDetector';
import { analyzeRootCause } from '../services/ai/rootCauseAnalyzer';
import { matchProjectsForChallenge } from '../services/ai/projectMatcher';
import { analyzeChallenge } from '../services/ai/challengeIQ';
import Challenge from '../models/Challenge';
import { isDbConnected } from '../config/db';
import { inMemoryChallenges } from './challengeController';
import { inMemoryProjects } from './projectController';

export const classify = async (req: Request, res: Response) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ success: false, message: 'Text input required' });

    const result = classifyProblem(text);
    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const checkDuplicates = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    if (!title && !description) return res.status(400).json({ success: false, message: 'Title or description required' });

    const existing = isDbConnected ? await Challenge.find() : inMemoryChallenges;
    const result = detectDuplicates(title || '', description || '', existing);
    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const rootCause = async (req: Request, res: Response) => {
  try {
    const { title, description, category } = req.body;
    if (!description) return res.status(400).json({ success: false, message: 'Description required' });

    const result = analyzeRootCause(title || 'Problem', description, category || 'General');
    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const matchProjects = async (req: Request, res: Response) => {
  try {
    const { title, description, category, requiredSkills, technologies } = req.body;
    const matches = matchProjectsForChallenge(
      { title: title || 'Challenge', description: description || '', category, requiredSkills, technologies },
      inMemoryProjects
    );
    return res.status(200).json({ success: true, data: matches });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const analyzeFullChallenge = async (req: Request, res: Response) => {
  try {
    const { title, description, location } = req.body;
    if (!description) return res.status(400).json({ success: false, message: 'Description required' });

    const existingChallenges = isDbConnected ? await Challenge.find() : inMemoryChallenges;
    const result = analyzeChallenge(title || description.slice(0, 40), description, location, existingChallenges, inMemoryProjects);

    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
