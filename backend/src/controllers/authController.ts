import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { JWT_SECRET, AuthRequest } from '../middleware/authMiddleware';
import { isDbConnected } from '../config/db';

export const inMemoryUsers: any[] = [
  {
    id: 'user-admin-1',
    _id: 'user-admin-1',
    name: 'Dr. Ramesh Kumar',
    email: 'admin@solutionhub.ai',
    rawPassword: 'admin123',
    passwordHash: bcrypt.hashSync('admin123', 10),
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
    passwordHash: bcrypt.hashSync('student123', 10),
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
    passwordHash: bcrypt.hashSync('faculty123', 10),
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
    passwordHash: bcrypt.hashSync('admin123', 10),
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
    passwordHash: bcrypt.hashSync('industry123', 10),
    role: 'INDUSTRY',
    organization: 'Bosch India',
    companyName: 'Bosch India Solutions',
    industryDomain: ['IoT', 'Smart Cities', 'Automotive', 'CleanTech'],
    location: 'Bengaluru, Karnataka',
    innovationScore: 940,
  },
];

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, institution, skills, location } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password' });
    }

    const normalizedRole = (role || 'CITIZEN').toUpperCase();
    const allowedRoles = ['STUDENT', 'FACULTY', 'INDUSTRY', 'ADMIN', 'CITIZEN', 'NGO'];
    const validRole = allowedRoles.includes(normalizedRole) ? normalizedRole : 'CITIZEN';

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    let userObj: any;

    if (isDbConnected) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }

      userObj = await User.create({
        name,
        email,
        passwordHash,
        role: validRole,
        institution,
        skills: Array.isArray(skills) ? skills : skills ? skills.split(',').map((s: string) => s.trim()) : [],
        location: location || 'India',
      });
    } else {
      const existing = inMemoryUsers.find(u => u.email === email);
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
        skills: Array.isArray(skills) ? skills : skills ? skills.split(',').map((s: string) => s.trim()) : [],
        location: location || 'India',
        innovationScore: 100,
        createdAt: new Date(),
      };
      inMemoryUsers.push(userObj);
    }

    const token = jwt.sign({ id: userObj.id || userObj._id, email: userObj.email, role: userObj.role }, JWT_SECRET, {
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
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    let user: any;
    if (isDbConnected) {
      user = await User.findOne({ email });
    } else {
      user = inMemoryUsers.find(u => u.email === email);
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    let isMatch = false;
    if (user.rawPassword && password === user.rawPassword) {
      isMatch = true;
    } else if (user.passwordHash) {
      isMatch = await bcrypt.compare(password, user.passwordHash);
    }

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id || user._id, email: user.email, role: user.role }, JWT_SECRET, {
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
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    let user: any;
    if (isDbConnected) {
      user = await User.findById(id).select('-passwordHash');
    } else {
      user = inMemoryUsers.find(u => u.id === id || u._id === id);
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({ success: true, user });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    return res.status(200).json({ success: true, user: req.user });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
