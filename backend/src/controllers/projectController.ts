import { Request, Response } from 'express';
import Project from '../models/Project';
import Challenge from '../models/Challenge';
import { isDbConnected } from '../config/db';
import { inMemoryChallenges } from './challengeController';

export const inMemoryProjects: any[] = [
  {
    id: 'p1',
    _id: 'p1',
    title: 'Smart IoT Water Monitoring Platform',
    description: 'An automated IoT sensor network using ESP32 controllers to monitor water level, flow, and quality in rural overhead tanks.',
    objectives: 'Eliminate manual pump operation, provide real-time mobile alerts, and reduce water shortage by 90%.',
    challengeId: '1',
    team: ['Arjun Sharma', 'Priya Narayanan'],
    university: 'IIT Madras',
    industryPartner: 'Bosch India',
    skills: ['IoT', 'ESP32', 'React', 'Python', 'Sensors'],
    status: 'Prototype',
    progress: 65,
    matchScore: 94,
    createdAt: new Date('2026-08-11'),
  },
  {
    id: 'p2',
    _id: 'p2',
    title: 'Smart Solar Street Lighting System',
    description: 'Solar LED street light retrofit with IoT fault detection sensors connected to municipal administration dashboard.',
    objectives: 'Ensure 100% lighting uptime on school access roads and reduce energy expenditure.',
    challengeId: '2',
    team: ['Rohan Gupta', 'Sneha Iyer'],
    university: 'BITS Pilani',
    industryPartner: 'Tata Consultancy Services',
    skills: ['Electrical Engineering', 'IoT', 'Solar Panels', 'Project Management'],
    status: 'Testing',
    progress: 80,
    matchScore: 89,
    createdAt: new Date('2026-08-09'),
  },
  {
    id: 'p3',
    _id: 'p3',
    title: 'AI Crop Disease Detection Mobile App',
    description: 'Computer vision leaf scanning app for early detection of crop pathogens for smallholder farmers.',
    objectives: 'Reduce crop loss by 35% through early visual diagnosis and recommended biological treatments.',
    challengeId: '4',
    team: ['Priya Narayanan', 'Arjun Sharma'],
    university: 'Anna University',
    industryPartner: 'Mahindra AgriTech',
    skills: ['Machine Learning', 'Computer Vision', 'Mobile Dev', 'Python'],
    status: 'Active',
    progress: 45,
    matchScore: 90,
    createdAt: new Date('2026-08-06'),
  },
  {
    id: 'p4',
    _id: 'p4',
    title: 'Rural Telemedicine Health Kiosk',
    description: 'Low-cost diagnostic kiosk with video consultation and AI health triage system for remote villages.',
    objectives: 'Connect villagers with certified doctors within 15 minutes of consultation request.',
    challengeId: '5',
    team: ['Arjun Sharma', 'Prof. Ananya Sen'],
    university: 'Amrita Vishwa Vidyapeetham',
    industryPartner: 'Jio Platforms',
    skills: ['Full-Stack', 'Healthcare IT', 'AI', 'UX Design'],
    status: 'Pilot',
    progress: 85,
    matchScore: 93,
    createdAt: new Date('2026-07-22'),
  },
];

export const getProjects = async (req: Request, res: Response) => {
  try {
    const { challengeId } = req.query;
    if (isDbConnected) {
      const query: any = {};
      if (challengeId) query.challengeId = challengeId;
      const projects = await Project.find(query).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: projects.length, data: projects });
    } else {
      let list = [...inMemoryProjects];
      if (challengeId) {
        list = list.filter(p => String(p.challengeId) === String(challengeId));
      }
      return res.status(200).json({ success: true, count: list.length, data: list });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProjectById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    return res.status(200).json({ success: true, data: project });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createProject = async (req: Request, res: Response) => {
  try {
    const { title, description, challengeId, team, university, industryPartner, skills, status } = req.body;

    if (!title || !description || !challengeId) {
      return res.status(400).json({ success: false, message: 'Title, description and challengeId are required' });
    }

    const projData: any = {
      title,
      description,
      challengeId,
      team: Array.isArray(team) ? team : team ? [team] : ['Student Team'],
      university: university || 'IIT Madras',
      industryPartner: industryPartner || 'Industry Collaborator',
      skills: Array.isArray(skills) ? skills : skills ? skills.split(',').map((s: string) => s.trim()) : ['Full-Stack', 'IoT'],
      status: status || 'Proposal',
      progress: 10,
      matchScore: Math.floor(Math.random() * 15) + 82,
      createdAt: new Date(),
    };

    let newProj: any;
    if (isDbConnected) {
      newProj = await Project.create(projData);
      await Challenge.findByIdAndUpdate(challengeId, { status: 'Matched' });
    } else {
      const id = `p${inMemoryProjects.length + 1}`;
      newProj = { id, _id: id, ...projData };
      inMemoryProjects.unshift(newProj);

      const challenge = inMemoryChallenges.find((c: any) => String(c.id) === String(challengeId) || String(c._id) === String(challengeId));
      if (challenge) {
        challenge.status = 'Matched';
      }
    }

    return res.status(201).json({ success: true, data: newProj });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let updated: any;

    if (isDbConnected) {
      updated = await Project.findByIdAndUpdate(id, req.body, { new: true });
    } else {
      const idx = inMemoryProjects.findIndex(p => p.id === id || p._id === id);
      if (idx !== -1) {
        inMemoryProjects[idx] = { ...inMemoryProjects[idx], ...req.body, updatedAt: new Date() };
        updated = inMemoryProjects[idx];
      }
    }

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    return res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
