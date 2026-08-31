import { Request, Response } from 'express';
import Report from '../models/Report';
import Challenge from '../models/Challenge';
import { isDbConnected } from '../config/db';
import { analyzeChallenge } from '../services/ai/challengeIQ';
import { inMemoryChallenges } from './challengeController';
import { inMemoryProjects } from './projectController';

export const inMemoryReports: any[] = [];

export const createReport = async (req: Request, res: Response) => {
  try {
    const { title, description, category, location, submittedBy } = req.body;

    if (!description) {
      return res.status(400).json({ success: false, message: 'Description is required' });
    }

    const problemTitle = title || description.slice(0, 50) + (description.length > 50 ? '...' : '');

    const existingChallenges = isDbConnected ? await Challenge.find() : inMemoryChallenges;
    const existingProjects = inMemoryProjects;

    // ChallengeIQ Engine Analysis (ML + Embeddings + LLM)
    const aiAnalysis = await analyzeChallenge(problemTitle, description, location, existingChallenges, existingProjects);

    const reportData: any = {
      title: problemTitle,
      description,
      category: category || aiAnalysis.classification.category,
      location: location || 'India',
      submittedBy,
      status: 'Analyzed',
      aiAnalysis,
      createdAt: new Date(),
    };

    let newReport: any;
    if (isDbConnected) {
      newReport = await Report.create(reportData);

      await Challenge.create({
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
    } else {
      const id = `rep-${inMemoryReports.length + 1}`;
      newReport = { id, _id: id, ...reportData };
      inMemoryReports.unshift(newReport);

      const challengeId = String(inMemoryChallenges.length + 1);
      inMemoryChallenges.unshift({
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
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getReports = async (req: Request, res: Response) => {
  try {
    if (isDbConnected) {
      const reports = await Report.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: reports.length, data: reports });
    } else {
      return res.status(200).json({ success: true, count: inMemoryReports.length, data: inMemoryReports });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
