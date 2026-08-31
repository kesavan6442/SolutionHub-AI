"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUniversity = exports.getUniversityById = exports.getUniversities = exports.inMemoryUniversities = void 0;
const University_1 = __importDefault(require("../models/University"));
const User_1 = __importDefault(require("../models/User"));
const Project_1 = __importDefault(require("../models/Project"));
const db_1 = require("../config/db");
exports.inMemoryUniversities = [
    {
        id: 'u1',
        _id: 'u1',
        name: 'IIT Madras',
        code: 'IITM',
        location: 'Chennai, Tamil Nadu',
        state: 'Tamil Nadu',
        website: 'https://www.iitm.ac.in',
        logo: '🏛️',
        departments: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Biotechnology', 'AI & DS'],
        ranking: 1,
        establishedYear: 1959,
        stats: { activeProjectsCount: 24, completedProjectsCount: 18, studentsCount: 1250, facultyCount: 140, industryPartnersCount: 35 },
    },
    {
        id: 'u2',
        _id: 'u2',
        name: 'BITS Pilani',
        code: 'BITS',
        location: 'Pilani, Rajasthan',
        state: 'Rajasthan',
        website: 'https://www.bits-pilani.ac.in',
        logo: '🎓',
        departments: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'IT'],
        ranking: 5,
        establishedYear: 1964,
        stats: { activeProjectsCount: 18, completedProjectsCount: 12, studentsCount: 980, facultyCount: 110, industryPartnersCount: 28 },
    },
    {
        id: 'u3',
        _id: 'u3',
        name: 'NIT Trichy',
        code: 'NITT',
        location: 'Tiruchirappalli, Tamil Nadu',
        state: 'Tamil Nadu',
        website: 'https://www.nitt.edu',
        logo: '🏫',
        departments: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Instrumentation'],
        ranking: 9,
        establishedYear: 1964,
        stats: { activeProjectsCount: 21, completedProjectsCount: 15, studentsCount: 1100, facultyCount: 125, industryPartnersCount: 30 },
    },
];
const getUniversities = async (req, res) => {
    try {
        if (db_1.isDbConnected) {
            const universities = await University_1.default.find().sort({ ranking: 1 });
            return res.status(200).json({ success: true, count: universities.length, data: universities });
        }
        else {
            return res.status(200).json({ success: true, count: exports.inMemoryUniversities.length, data: exports.inMemoryUniversities });
        }
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getUniversities = getUniversities;
const getUniversityById = async (req, res) => {
    try {
        const { id } = req.params;
        let uni;
        if (db_1.isDbConnected) {
            uni = await University_1.default.findById(id);
        }
        else {
            uni = exports.inMemoryUniversities.find(u => u.id === id || u._id === id);
        }
        if (!uni) {
            return res.status(404).json({ success: false, message: 'University not found' });
        }
        let students = [];
        let faculty = [];
        let projects = [];
        if (db_1.isDbConnected) {
            students = await User_1.default.find({ universityId: id, role: 'STUDENT' }).select('-passwordHash');
            faculty = await User_1.default.find({ universityId: id, role: 'FACULTY' }).select('-passwordHash');
            projects = await Project_1.default.find({ universityId: id });
        }
        return res.status(200).json({
            success: true,
            data: {
                ...uni.toJSON ? uni.toJSON() : uni,
                enrolledStudents: students,
                facultyList: faculty,
                projectsList: projects,
            },
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getUniversityById = getUniversityById;
const createUniversity = async (req, res) => {
    try {
        const { name, code, location, state, website, logo, departments } = req.body;
        if (!name || !code || !location) {
            return res.status(400).json({ success: false, message: 'Name, code, and location are required' });
        }
        const uniData = {
            name,
            code: code.toUpperCase(),
            location,
            state: state || 'India',
            website: website || '',
            logo: logo || '🏛️',
            departments: departments || ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil'],
            ranking: Math.floor(Math.random() * 20) + 1,
            establishedYear: 1975,
            stats: { activeProjectsCount: 0, completedProjectsCount: 0, studentsCount: 0, facultyCount: 0, industryPartnersCount: 0 },
        };
        let created;
        if (db_1.isDbConnected) {
            created = await University_1.default.create(uniData);
        }
        else {
            const id = `u${exports.inMemoryUniversities.length + 1}`;
            created = { id, _id: id, ...uniData };
            exports.inMemoryUniversities.push(created);
        }
        return res.status(201).json({ success: true, data: created });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.createUniversity = createUniversity;
