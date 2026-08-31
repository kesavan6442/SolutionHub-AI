import { Request, Response } from 'express';
import Project from '../models/Project';
import Challenge from '../models/Challenge';
import User from '../models/User';
import Notification from '../models/Notification';
import { isDbConnected } from '../config/db';
import { inMemoryProjects } from './projectController';
import { inMemoryChallenges } from './challengeController';
import { inMemoryUsers } from './authController';
import {
  matchStudentsForProject,
  matchFacultyForProject,
  matchIndustryForProject,
  matchUniversitiesForChallenge,
} from '../services/matchmakingService';

export const joinProject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { studentId, name, email, skills, department, message } = req.body;

    if (!studentId || !name) {
      return res.status(400).json({ success: false, message: 'Student details required' });
    }

    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const newRequest = {
      studentId,
      name,
      email: email || '',
      skills: skills || [],
      department: department || '',
      status: 'PENDING',
      message: message || 'I would like to contribute my skills to this project.',
      requestedAt: new Date(),
    };

    if (isDbConnected) {
      project.joinRequests.push(newRequest);
      await project.save();

      // Create Notification for Project Owner
      if (project.createdBy) {
        await Notification.create({
          userId: project.createdBy,
          title: 'New Student Join Request',
          message: `${name} requested to join your project "${project.title}".`,
          type: 'JOIN_REQUEST',
          link: `/projects/${project._id}`,
        });
      }
    } else {
      if (!project.joinRequests) project.joinRequests = [];
      project.joinRequests.push(newRequest);
    }

    return res.status(200).json({
      success: true,
      message: 'Join request submitted successfully. Waiting for project owner approval.',
      project,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const respondJoinRequest = async (req: Request, res: Response) => {
  try {
    const { id, requestId } = req.params;
    const { status } = req.body; // 'APPROVED' or 'REJECTED'

    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const reqItem = project.joinRequests.find((r: any) => String(r._id || r.id) === requestId || r.studentId === requestId);
    if (!reqItem) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    reqItem.status = status;

    if (status === 'APPROVED') {
      const alreadyMember = project.students.some((s: any) => s.studentId === reqItem.studentId);
      if (!alreadyMember) {
        project.students.push({
          studentId: reqItem.studentId,
          name: reqItem.name,
          email: reqItem.email,
          department: reqItem.department,
          roleInProject: 'Developer',
        });
      }
    }

    if (isDbConnected) {
      await project.save();
      await Notification.create({
        userId: reqItem.studentId,
        title: `Join Request ${status}`,
        message: `Your request to join "${project.title}" was ${status.toLowerCase()}.`,
        type: 'JOIN_REQUEST',
        link: `/projects/${project._id}`,
      });
    }

    return res.status(200).json({ success: true, message: `Join request ${status.toLowerCase()}`, project });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const requestMentorship = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { facultyId, facultyName } = req.body;

    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    project.facultyMentorId = facultyId;
    project.facultyMentorName = facultyName || 'Assigned Faculty Mentor';

    if (isDbConnected) {
      await project.save();
      await Notification.create({
        userId: facultyId,
        title: 'Faculty Mentorship Request',
        message: `You have been requested to mentor project "${project.title}".`,
        type: 'MENTOR_REQUEST',
        link: `/projects/${project._id}`,
      });
    }

    return res.status(200).json({ success: true, message: 'Mentorship request sent', project });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const requestCollaboration = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { partnerId, companyName, offerDetails } = req.body;

    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const collabItem = {
      partnerId,
      companyName,
      offerDetails: offerDetails || 'CSR Funding & Technical Mentorship',
      status: 'APPROVED', // Auto-approve for demo
      requestedAt: new Date(),
    };

    project.industryPartnerId = partnerId;
    project.industryPartnerName = companyName;

    if (!project.collaborationRequests) project.collaborationRequests = [];
    project.collaborationRequests.push(collabItem);

    if (isDbConnected) {
      await project.save();
    }

    return res.status(200).json({ success: true, message: 'Industry collaboration established', project });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProgress = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { progress, milestones } = req.body;

    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (typeof progress === 'number') {
      project.progress = Math.min(100, Math.max(0, progress));
      if (project.progress === 100) {
        project.status = 'COMPLETED';
      }
    }

    if (milestones && Array.isArray(milestones)) {
      project.milestones = milestones;
    }

    if (isDbConnected) {
      await project.save();
    }

    return res.status(200).json({ success: true, message: 'Project progress updated', project });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const completeProjectAndRecordImpact = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { description, implementationDetails, impact, beneficiaries, costSaved, timeSaved, evidenceUrl } = req.body;

    let project: any;
    if (isDbConnected) {
      project = await Project.findById(id);
    } else {
      project = inMemoryProjects.find(p => p.id === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    project.status = 'COMPLETED';
    project.progress = 100;
    project.outcomes = {
      description: description || 'Project successfully developed and deployed in target community.',
      implementationDetails: implementationDetails || 'Hardware deployed with mobile app monitoring.',
      impact: impact || 'Directly improved community water & infrastructure reliability.',
      beneficiaries: Number(beneficiaries) || 2500,
      costSaved: costSaved || '₹45,000 / year',
      timeSaved: timeSaved || '15 hours / week',
      evidenceUrl: evidenceUrl || '',
      completionDate: new Date(),
    };

    // Mark associated Challenge as SOLVED
    if (project.challengeId) {
      if (isDbConnected) {
        await Challenge.findByIdAndUpdate(project.challengeId, { status: 'Resolved' });
      } else {
        const c = inMemoryChallenges.find(ch => ch.id === project.challengeId || ch._id === project.challengeId);
        if (c) c.status = 'Resolved';
      }
    }

    if (isDbConnected) {
      await project.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Project completed successfully! Impact metrics recorded and challenge marked as SOLVED.',
      project,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getMatchmakingRecommendations = async (req: Request, res: Response) => {
  try {
    const { projectId, challengeId } = req.query;

    let project: any;
    let challenge: any;
    let students: any[] = [];
    let faculty: any[] = [];
    let industry: any[] = [];
    let projects: any[] = [];
    let universities: any[] = [];

    if (isDbConnected) {
      students = await User.find({ role: 'STUDENT' });
      faculty = await User.find({ role: 'FACULTY' });
      industry = await User.find({ role: 'INDUSTRY' });
      projects = await Project.find();
      if (projectId) project = await Project.findById(projectId as string);
      if (challengeId) challenge = await Challenge.findById(challengeId as string);
    } else {
      students = inMemoryUsers.filter(u => u.role === 'STUDENT');
      faculty = inMemoryUsers.filter(u => u.role === 'FACULTY');
      industry = inMemoryUsers.filter(u => u.role === 'INDUSTRY');
      projects = inMemoryProjects;
      if (projectId) project = inMemoryProjects.find(p => p.id === projectId || p._id === projectId);
      if (challengeId) challenge = inMemoryChallenges.find(c => c.id === challengeId || c._id === challengeId);
    }

    const matchedStudents = project ? matchStudentsForProject(project, students) : [];
    const matchedFaculty = project ? matchFacultyForProject(project, faculty) : [];
    const matchedIndustry = project ? matchIndustryForProject(project, industry) : [];
    const universityMapping = challengeId ? matchUniversitiesForChallenge(challengeId as string, projects, universities) : [];

    return res.status(200).json({
      success: true,
      matchedStudents,
      matchedFaculty,
      matchedIndustry,
      universityMapping,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
