import { Request, Response } from 'express';
import Challenge from '../models/Challenge';
import Project from '../models/Project';
import { isDbConnected } from '../config/db';
import { analyzeChallenge } from '../services/ai/challengeIQ';
import { inMemoryProjects } from './projectController';

// Initial in-memory seed challenges
export const inMemoryChallenges: any[] = [
  {
    id: '1',
    _id: '1',
    title: 'Smart Water Tank Monitoring System',
    description: 'Our village has frequent water shortages. The overhead tank becomes empty because the pump is manually operated and nobody knows the correct time to switch it on.',
    category: 'Water Management',
    subcategory: 'Smart Water Monitoring',
    priority: 'HIGH',
    location: 'Villupuram, Tamil Nadu',
    affectedPopulation: 2500,
    feasibilityScore: 87,
    impactScore: 92,
    similarReportsCount: 17,
    status: 'Matched',
    rootCause: 'Manual tank monitoring and pump operation',
    technologies: ['IoT', 'ESP32', 'Cloud', 'Mobile App', 'Sensors'],
    requiredSkills: ['IoT', 'Embedded Systems', 'Python', 'React', 'Data Analytics'],
    estimatedCost: '₹25,000 – ₹50,000',
    timeline: '8 weeks',
    createdAt: new Date('2026-08-10'),
    universityMatch: 94,
    facultyMatch: 91,
    studentMatch: 88,
    industryMatch: 86,
  },
  {
    id: '2',
    _id: '2',
    title: 'Unsafe School Road Lighting',
    description: 'Street lights are not working near the government school. Students face darkness around the school road at night.',
    category: 'Public Safety',
    subcategory: 'Urban Lighting',
    priority: 'CRITICAL',
    location: 'Coimbatore, Tamil Nadu',
    affectedPopulation: 1200,
    feasibilityScore: 95,
    impactScore: 88,
    similarReportsCount: 31,
    status: 'Verified',
    rootCause: 'Non-functional street lights due to maintenance failure',
    technologies: ['Solar Panels', 'LED', 'IoT Sensors', 'Municipal API'],
    requiredSkills: ['Electrical Engineering', 'IoT', 'Project Management'],
    estimatedCost: '₹18,000 – ₹32,000',
    timeline: '5 weeks',
    createdAt: new Date('2026-08-08'),
    universityMatch: 89,
    facultyMatch: 85,
    studentMatch: 78,
    industryMatch: 91,
  },
  {
    id: '3',
    _id: '3',
    title: 'Waste Segregation at Source',
    description: 'Citizens in our ward mix all garbage. Collection workers face health hazards. No segregation is done.',
    category: 'Waste Management',
    subcategory: 'Solid Waste',
    priority: 'MEDIUM',
    location: 'Bengaluru, Karnataka',
    affectedPopulation: 8000,
    feasibilityScore: 82,
    impactScore: 79,
    similarReportsCount: 45,
    status: 'AI_Analyzed',
    rootCause: 'Lack of community awareness and proper bin infrastructure',
    technologies: ['Mobile App', 'QR Codes', 'RFID', 'Cloud Dashboard'],
    requiredSkills: ['App Development', 'Backend', 'Community Management'],
    estimatedCost: '₹40,000 – ₹80,000',
    timeline: '12 weeks',
    createdAt: new Date('2026-08-12'),
    universityMatch: 76,
    facultyMatch: 80,
    studentMatch: 85,
    industryMatch: 72,
  },
  {
    id: '4',
    _id: '4',
    title: 'Crop Disease Early Detection',
    description: 'Farmers in our region cannot detect diseases early enough. By the time disease is visible, 40% of crops are already lost.',
    category: 'Agriculture',
    subcategory: 'Precision Farming',
    priority: 'HIGH',
    location: 'Nashik, Maharashtra',
    affectedPopulation: 3800,
    feasibilityScore: 78,
    impactScore: 90,
    similarReportsCount: 22,
    status: 'Matched',
    rootCause: 'No early detection tool for farmers; reliance on visual inspection',
    technologies: ['Computer Vision', 'ML', 'Drone', 'Mobile App'],
    requiredSkills: ['Machine Learning', 'Computer Vision', 'Mobile Dev', 'Agriculture'],
    estimatedCost: '₹60,000 – ₹1,20,000',
    timeline: '16 weeks',
    createdAt: new Date('2026-08-05'),
    universityMatch: 88,
    facultyMatch: 92,
    studentMatch: 82,
    industryMatch: 78,
  },
  {
    id: '5',
    _id: '5',
    title: 'Rural Telemedicine Access',
    description: 'Our village is 40km from the nearest hospital. Villagers skip medical care due to travel cost and time.',
    category: 'Healthcare',
    subcategory: 'Telemedicine',
    priority: 'CRITICAL',
    location: 'Rayagada, Odisha',
    affectedPopulation: 6500,
    feasibilityScore: 84,
    impactScore: 95,
    similarReportsCount: 28,
    status: 'Project_Active',
    rootCause: 'Geographic isolation and inadequate healthcare infrastructure',
    technologies: ['Video Conferencing', 'EHR', 'Mobile App', 'AI Triage'],
    requiredSkills: ['Full-Stack', 'Healthcare IT', 'AI', 'UX Design'],
    estimatedCost: '₹1,50,000 – ₹3,00,000',
    timeline: '20 weeks',
    createdAt: new Date('2026-07-20'),
    universityMatch: 91,
    facultyMatch: 88,
    studentMatch: 79,
    industryMatch: 93,
  },
  {
    id: '6',
    _id: '6',
    title: 'Flood Early Warning System',
    description: 'Low-lying areas in our city flood without warning every monsoon. Residents have no alert system.',
    category: 'Disaster Management',
    subcategory: 'Flood Prediction',
    priority: 'CRITICAL',
    location: 'Patna, Bihar',
    affectedPopulation: 15000,
    feasibilityScore: 80,
    impactScore: 97,
    similarReportsCount: 53,
    status: 'Resolved',
    rootCause: 'No real-time water level monitoring in flood-prone areas',
    technologies: ['IoT', 'Water Level Sensors', 'SMS Gateway', 'GIS'],
    requiredSkills: ['IoT', 'GIS', 'Backend', 'Data Science'],
    estimatedCost: '₹2,00,000 – ₹4,00,000',
    timeline: '14 weeks',
    createdAt: new Date('2026-06-15'),
    universityMatch: 92,
    facultyMatch: 94,
    studentMatch: 90,
    industryMatch: 88,
  },
];

export const getChallenges = async (req: Request, res: Response) => {
  try {
    const { category, priority, status, search } = req.query;

    if (isDbConnected) {
      const query: any = {};
      if (category && category !== 'All') query.category = category;
      if (priority && priority !== 'All') query.priority = priority;
      if (status && status !== 'All') query.status = status;
      if (search) {
        query.$or = [
          { title: { $regex: search as string, $options: 'i' } },
          { description: { $regex: search as string, $options: 'i' } },
        ];
      }
      const challenges = await Challenge.find(query).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: challenges.length, data: challenges });
    } else {
      let filtered = [...inMemoryChallenges];
      if (category && category !== 'All') {
        filtered = filtered.filter(c => c.category === category);
      }
      if (priority && priority !== 'All') {
        filtered = filtered.filter(c => c.priority === priority);
      }
      if (status && status !== 'All') {
        filtered = filtered.filter(c => c.status === status);
      }
      if (search) {
        const s = (search as string).toLowerCase();
        filtered = filtered.filter(c => c.title.toLowerCase().includes(s) || c.description.toLowerCase().includes(s));
      }
      return res.status(200).json({ success: true, count: filtered.length, data: filtered });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getChallengeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    let challenge: any;
    if (isDbConnected) {
      challenge = await Challenge.findById(id);
    } else {
      challenge = inMemoryChallenges.find(c => c.id === id || c._id === id);
    }

    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    return res.status(200).json({ success: true, data: challenge });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createChallenge = async (req: Request, res: Response) => {
  try {
    const { title, description, location, category: manualCategory } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Title and description are required' });
    }

    // Run ChallengeIQ AI analysis automatically
    const existingList = isDbConnected ? await Challenge.find() : inMemoryChallenges;
    const aiResult = await analyzeChallenge(title, description, location, existingList, inMemoryProjects);

    const challengeData: any = {
      title,
      description,
      location: location || 'India',
      category: manualCategory || aiResult.classification.category,
      priority: aiResult.priority,
      status: 'AI_Analyzed',
      rootCause: aiResult.rootCause.rootCause,
      technologies: aiResult.rootCause.suggestedInterventions,
      requiredSkills: [aiResult.classification.category, 'IoT', 'Data Analytics'],
      feasibilityScore: aiResult.feasibilityScore,
      impactScore: aiResult.impactScore,
      similarReportsCount: aiResult.duplicateCheck.isDuplicate ? 1 : 0,
      aiClassification: aiResult.classification,
      affectedPopulation: Math.floor(Math.random() * 3000) + 1000,
      estimatedCost: '₹30,000 – ₹60,000',
      timeline: '8 weeks',
      createdAt: new Date(),
    };

    let newChallenge: any;
    if (isDbConnected) {
      newChallenge = await Challenge.create(challengeData);
    } else {
      const id = String(inMemoryChallenges.length + 1);
      newChallenge = { id, _id: id, ...challengeData };
      inMemoryChallenges.unshift(newChallenge);
    }

    return res.status(201).json({
      success: true,
      data: newChallenge,
      aiAnalysis: aiResult,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateChallenge = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    let updated: any;
    if (isDbConnected) {
      updated = await Challenge.findByIdAndUpdate(id, req.body, { new: true });
    } else {
      const index = inMemoryChallenges.findIndex(c => c.id === id || c._id === id);
      if (index !== -1) {
        inMemoryChallenges[index] = { ...inMemoryChallenges[index], ...req.body, updatedAt: new Date() };
        updated = inMemoryChallenges[index];
      }
    }

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Challenge not found' });
    }

    return res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteChallenge = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (isDbConnected) {
      const removed = await Challenge.findByIdAndDelete(id);
      if (!removed) return res.status(404).json({ success: false, message: 'Challenge not found' });
    } else {
      const index = inMemoryChallenges.findIndex(c => c.id === id || c._id === id);
      if (index === -1) return res.status(404).json({ success: false, message: 'Challenge not found' });
      inMemoryChallenges.splice(index, 1);
    }

    return res.status(200).json({ success: true, message: 'Challenge deleted successfully' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
