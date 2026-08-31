"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMatchmakingRecommendations = exports.completeProjectAndRecordImpact = exports.updateProgress = exports.requestCollaboration = exports.requestMentorship = exports.respondJoinRequest = exports.joinProject = void 0;
const Project_1 = __importDefault(require("../models/Project"));
const Challenge_1 = __importDefault(require("../models/Challenge"));
const User_1 = __importDefault(require("../models/User"));
const Notification_1 = __importDefault(require("../models/Notification"));
const db_1 = require("../config/db");
const projectController_1 = require("./projectController");
const challengeController_1 = require("./challengeController");
const authController_1 = require("./authController");
const matchmakingService_1 = require("../services/matchmakingService");
const joinProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { studentId, name, email, skills, department, message } = req.body;
        if (!studentId || !name) {
            return res.status(400).json({ success: false, message: 'Student details required' });
        }
        let project;
        if (db_1.isDbConnected) {
            project = await Project_1.default.findById(id);
        }
        else {
            project = projectController_1.inMemoryProjects.find(p => p.id === id || p._id === id);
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
        if (db_1.isDbConnected) {
            project.joinRequests.push(newRequest);
            await project.save();
            // Create Notification for Project Owner
            if (project.createdBy) {
                await Notification_1.default.create({
                    userId: project.createdBy,
                    title: 'New Student Join Request',
                    message: `${name} requested to join your project "${project.title}".`,
                    type: 'JOIN_REQUEST',
                    link: `/projects/${project._id}`,
                });
            }
        }
        else {
            if (!project.joinRequests)
                project.joinRequests = [];
            project.joinRequests.push(newRequest);
        }
        return res.status(200).json({
            success: true,
            message: 'Join request submitted successfully. Waiting for project owner approval.',
            project,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.joinProject = joinProject;
const respondJoinRequest = async (req, res) => {
    try {
        const { id, requestId } = req.params;
        const { status } = req.body; // 'APPROVED' or 'REJECTED'
        let project;
        if (db_1.isDbConnected) {
            project = await Project_1.default.findById(id);
        }
        else {
            project = projectController_1.inMemoryProjects.find(p => p.id === id || p._id === id);
        }
        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }
        const reqItem = project.joinRequests.find((r) => String(r._id || r.id) === requestId || r.studentId === requestId);
        if (!reqItem) {
            return res.status(404).json({ success: false, message: 'Request not found' });
        }
        reqItem.status = status;
        if (status === 'APPROVED') {
            const alreadyMember = project.students.some((s) => s.studentId === reqItem.studentId);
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
        if (db_1.isDbConnected) {
            await project.save();
            await Notification_1.default.create({
                userId: reqItem.studentId,
                title: `Join Request ${status}`,
                message: `Your request to join "${project.title}" was ${status.toLowerCase()}.`,
                type: 'JOIN_REQUEST',
                link: `/projects/${project._id}`,
            });
        }
        return res.status(200).json({ success: true, message: `Join request ${status.toLowerCase()}`, project });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.respondJoinRequest = respondJoinRequest;
const requestMentorship = async (req, res) => {
    try {
        const { id } = req.params;
        const { facultyId, facultyName } = req.body;
        let project;
        if (db_1.isDbConnected) {
            project = await Project_1.default.findById(id);
        }
        else {
            project = projectController_1.inMemoryProjects.find(p => p.id === id || p._id === id);
        }
        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }
        project.facultyMentorId = facultyId;
        project.facultyMentorName = facultyName || 'Assigned Faculty Mentor';
        if (db_1.isDbConnected) {
            await project.save();
            await Notification_1.default.create({
                userId: facultyId,
                title: 'Faculty Mentorship Request',
                message: `You have been requested to mentor project "${project.title}".`,
                type: 'MENTOR_REQUEST',
                link: `/projects/${project._id}`,
            });
        }
        return res.status(200).json({ success: true, message: 'Mentorship request sent', project });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.requestMentorship = requestMentorship;
const requestCollaboration = async (req, res) => {
    try {
        const { id } = req.params;
        const { partnerId, companyName, offerDetails } = req.body;
        let project;
        if (db_1.isDbConnected) {
            project = await Project_1.default.findById(id);
        }
        else {
            project = projectController_1.inMemoryProjects.find(p => p.id === id || p._id === id);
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
        if (!project.collaborationRequests)
            project.collaborationRequests = [];
        project.collaborationRequests.push(collabItem);
        if (db_1.isDbConnected) {
            await project.save();
        }
        return res.status(200).json({ success: true, message: 'Industry collaboration established', project });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.requestCollaboration = requestCollaboration;
const updateProgress = async (req, res) => {
    try {
        const { id } = req.params;
        const { progress, milestones } = req.body;
        let project;
        if (db_1.isDbConnected) {
            project = await Project_1.default.findById(id);
        }
        else {
            project = projectController_1.inMemoryProjects.find(p => p.id === id || p._id === id);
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
        if (db_1.isDbConnected) {
            await project.save();
        }
        return res.status(200).json({ success: true, message: 'Project progress updated', project });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.updateProgress = updateProgress;
const completeProjectAndRecordImpact = async (req, res) => {
    try {
        const { id } = req.params;
        const { description, implementationDetails, impact, beneficiaries, costSaved, timeSaved, evidenceUrl } = req.body;
        let project;
        if (db_1.isDbConnected) {
            project = await Project_1.default.findById(id);
        }
        else {
            project = projectController_1.inMemoryProjects.find(p => p.id === id || p._id === id);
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
            if (db_1.isDbConnected) {
                await Challenge_1.default.findByIdAndUpdate(project.challengeId, { status: 'Resolved' });
            }
            else {
                const c = challengeController_1.inMemoryChallenges.find(ch => ch.id === project.challengeId || ch._id === project.challengeId);
                if (c)
                    c.status = 'Resolved';
            }
        }
        if (db_1.isDbConnected) {
            await project.save();
        }
        return res.status(200).json({
            success: true,
            message: 'Project completed successfully! Impact metrics recorded and challenge marked as SOLVED.',
            project,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.completeProjectAndRecordImpact = completeProjectAndRecordImpact;
const getMatchmakingRecommendations = async (req, res) => {
    try {
        const { projectId, challengeId } = req.query;
        let project;
        let challenge;
        let students = [];
        let faculty = [];
        let industry = [];
        let projects = [];
        let universities = [];
        if (db_1.isDbConnected) {
            students = await User_1.default.find({ role: 'STUDENT' });
            faculty = await User_1.default.find({ role: 'FACULTY' });
            industry = await User_1.default.find({ role: 'INDUSTRY' });
            projects = await Project_1.default.find();
            if (projectId)
                project = await Project_1.default.findById(projectId);
            if (challengeId)
                challenge = await Challenge_1.default.findById(challengeId);
        }
        else {
            students = authController_1.inMemoryUsers.filter(u => u.role === 'STUDENT');
            faculty = authController_1.inMemoryUsers.filter(u => u.role === 'FACULTY');
            industry = authController_1.inMemoryUsers.filter(u => u.role === 'INDUSTRY');
            projects = projectController_1.inMemoryProjects;
            if (projectId)
                project = projectController_1.inMemoryProjects.find(p => p.id === projectId || p._id === projectId);
            if (challengeId)
                challenge = challengeController_1.inMemoryChallenges.find(c => c.id === challengeId || c._id === challengeId);
        }
        const matchedStudents = project ? (0, matchmakingService_1.matchStudentsForProject)(project, students) : [];
        const matchedFaculty = project ? (0, matchmakingService_1.matchFacultyForProject)(project, faculty) : [];
        const matchedIndustry = project ? (0, matchmakingService_1.matchIndustryForProject)(project, industry) : [];
        const universityMapping = challengeId ? (0, matchmakingService_1.matchUniversitiesForChallenge)(challengeId, projects, universities) : [];
        return res.status(200).json({
            success: true,
            matchedStudents,
            matchedFaculty,
            matchedIndustry,
            universityMapping,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getMatchmakingRecommendations = getMatchmakingRecommendations;
