"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.getUserById = exports.login = exports.register = exports.inMemoryUsers = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const db_1 = require("../config/db");
exports.inMemoryUsers = [
    {
        id: 'user-admin-1',
        _id: 'user-admin-1',
        name: 'Dr. Ramesh Kumar',
        email: 'admin@solutionhub.ai',
        rawPassword: 'admin123',
        passwordHash: bcryptjs_1.default.hashSync('admin123', 10),
        role: 'ADMIN',
        institution: 'IIT Madras',
        organization: 'SolutionHub Advisory',
        department: 'Computer Science',
        skills: ['AI', 'Data Science', 'Governance'],
        location: 'Chennai, Tamil Nadu',
        innovationScore: 950,
    },
    {
        id: 'user-student-1',
        _id: 'user-student-1',
        name: 'Arjun Sharma',
        email: 'student@solutionhub.ai',
        rawPassword: 'student123',
        passwordHash: bcryptjs_1.default.hashSync('student123', 10),
        role: 'STUDENT',
        institution: 'IIT Madras',
        skills: ['IoT', 'React', 'Python', 'Embedded Systems'],
        location: 'Chennai, Tamil Nadu',
        innovationScore: 920,
    },
    {
        id: 'user-faculty-1',
        _id: 'user-faculty-1',
        name: 'Prof. Ananya Sen',
        email: 'faculty@solutionhub.ai',
        rawPassword: 'faculty123',
        passwordHash: bcryptjs_1.default.hashSync('faculty123', 10),
        role: 'FACULTY',
        institution: 'BITS Pilani',
        skills: ['IoT', 'Machine Learning', 'Smart Grids'],
        location: 'Pilani, Rajasthan',
        innovationScore: 880,
    },
    {
        id: 'user-university-1',
        _id: 'user-university-1',
        name: 'Dr. K. Swaminathan',
        email: 'uniadmin@iitm.ac.in',
        rawPassword: 'admin123',
        passwordHash: bcryptjs_1.default.hashSync('admin123', 10),
        role: 'UNIVERSITY_ADMIN',
        institution: 'IIT Madras',
        universityId: 'iitm',
        department: 'Administration',
        location: 'Chennai, Tamil Nadu',
        innovationScore: 950,
    },
    {
        id: 'user-industry-1',
        _id: 'user-industry-1',
        name: 'Vikram Mehta',
        email: 'industry@solutionhub.ai',
        rawPassword: 'industry123',
        passwordHash: bcryptjs_1.default.hashSync('industry123', 10),
        role: 'INDUSTRY',
        organization: 'Bosch India',
        companyName: 'Bosch India Solutions',
        industryDomain: ['IoT', 'Smart Cities', 'Automotive', 'CleanTech'],
        location: 'Bengaluru, Karnataka',
        innovationScore: 940,
    },
];
const register = async (req, res) => {
    try {
        const { name, email, password, role, institution, skills, location } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide name, email, and password' });
        }
        const normalizedRole = (role || 'CITIZEN').toUpperCase();
        const allowedRoles = ['STUDENT', 'FACULTY', 'INDUSTRY', 'ADMIN', 'CITIZEN', 'NGO'];
        const validRole = allowedRoles.includes(normalizedRole) ? normalizedRole : 'CITIZEN';
        const salt = await bcryptjs_1.default.genSalt(10);
        const passwordHash = await bcryptjs_1.default.hash(password, salt);
        let userObj;
        if (db_1.isDbConnected) {
            const existingUser = await User_1.default.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ success: false, message: 'User already exists with this email' });
            }
            userObj = await User_1.default.create({
                name,
                email,
                passwordHash,
                role: validRole,
                institution,
                skills: Array.isArray(skills) ? skills : skills ? skills.split(',').map((s) => s.trim()) : [],
                location: location || 'India',
            });
        }
        else {
            const existing = exports.inMemoryUsers.find(u => u.email === email);
            if (existing) {
                return res.status(400).json({ success: false, message: 'User already exists with this email' });
            }
            userObj = {
                id: `user-${Date.now()}`,
                _id: `user-${Date.now()}`,
                name,
                email,
                rawPassword: password,
                passwordHash,
                role: validRole,
                institution: institution || 'IIT Madras',
                skills: Array.isArray(skills) ? skills : skills ? skills.split(',').map((s) => s.trim()) : [],
                location: location || 'India',
                innovationScore: 100,
                createdAt: new Date(),
            };
            exports.inMemoryUsers.push(userObj);
        }
        const token = jsonwebtoken_1.default.sign({ id: userObj.id || userObj._id, email: userObj.email, role: userObj.role }, authMiddleware_1.JWT_SECRET, {
            expiresIn: '30d',
        });
        const userToReturn = {
            id: userObj.id || userObj._id,
            name: userObj.name,
            email: userObj.email,
            role: userObj.role,
            institution: userObj.institution,
            skills: userObj.skills,
            location: userObj.location,
            innovationScore: userObj.innovationScore,
        };
        return res.status(201).json({
            success: true,
            token,
            user: userToReturn,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }
        let user;
        if (db_1.isDbConnected) {
            user = await User_1.default.findOne({ email });
        }
        else {
            user = exports.inMemoryUsers.find(u => u.email === email);
        }
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        let isMatch = false;
        if (user.rawPassword && password === user.rawPassword) {
            isMatch = true;
        }
        else if (user.passwordHash) {
            isMatch = await bcryptjs_1.default.compare(password, user.passwordHash);
        }
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id || user._id, email: user.email, role: user.role }, authMiddleware_1.JWT_SECRET, {
            expiresIn: '30d',
        });
        const userToReturn = {
            id: user.id || user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            institution: user.institution || user.organization,
            skills: user.skills || [],
            location: user.location,
            innovationScore: user.innovationScore || 100,
        };
        return res.status(200).json({
            success: true,
            token,
            user: userToReturn,
        });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.login = login;
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        let user;
        if (db_1.isDbConnected) {
            user = await User_1.default.findById(id).select('-passwordHash');
        }
        else {
            user = exports.inMemoryUsers.find(u => u.id === id || u._id === id);
        }
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        return res.status(200).json({ success: true, user });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getUserById = getUserById;
const getMe = async (req, res) => {
    try {
        return res.status(200).json({ success: true, user: req.user });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getMe = getMe;
