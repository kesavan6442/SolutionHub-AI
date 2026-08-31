"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markNotificationRead = exports.getNotifications = exports.inMemoryNotifications = void 0;
const Notification_1 = __importDefault(require("../models/Notification"));
const db_1 = require("../config/db");
exports.inMemoryNotifications = [
    {
        id: 'n1',
        userId: '6a93d9bf8fefafa5e0fa6f2a',
        title: 'Match Found',
        message: 'Your profile has an 82% skill match with project "Smart IoT Water Monitoring Platform".',
        type: 'INFO',
        read: false,
        createdAt: new Date(),
    },
    {
        id: 'n2',
        userId: '6a93d9bf8fefafa5e0fa6f29',
        title: 'Mentorship Requested',
        message: 'Student team requested your mentorship for "AI Crop Disease Detection".',
        type: 'MENTOR_REQUEST',
        read: false,
        createdAt: new Date(),
    },
];
const getNotifications = async (req, res) => {
    try {
        const userId = req.user?.id || req.query.userId || '6a93d9bf8fefafa5e0fa6f2a';
        if (db_1.isDbConnected) {
            const notifications = await Notification_1.default.find({ userId }).sort({ createdAt: -1 });
            return res.status(200).json({ success: true, count: notifications.length, data: notifications });
        }
        else {
            const userNotifs = exports.inMemoryNotifications.filter(n => n.userId === userId || true);
            return res.status(200).json({ success: true, count: userNotifs.length, data: userNotifs });
        }
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.getNotifications = getNotifications;
const markNotificationRead = async (req, res) => {
    try {
        const { id } = req.params;
        if (db_1.isDbConnected) {
            await Notification_1.default.findByIdAndUpdate(id, { read: true });
        }
        else {
            const n = exports.inMemoryNotifications.find(item => item.id === id || item._id === id);
            if (n)
                n.read = true;
        }
        return res.status(200).json({ success: true, message: 'Notification marked as read' });
    }
    catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
exports.markNotificationRead = markNotificationRead;
