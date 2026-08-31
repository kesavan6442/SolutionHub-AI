import { Request, Response } from 'express';
import Notification from '../models/Notification';
import { isDbConnected } from '../config/db';

export const inMemoryNotifications: any[] = [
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

export const getNotifications = async (req: any, res: Response) => {
  try {
    const userId = req.user?.id || req.query.userId || '6a93d9bf8fefafa5e0fa6f2a';

    if (isDbConnected) {
      const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, count: notifications.length, data: notifications });
    } else {
      const userNotifs = inMemoryNotifications.filter(n => n.userId === userId || true);
      return res.status(200).json({ success: true, count: userNotifs.length, data: userNotifs });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const markNotificationRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (isDbConnected) {
      await Notification.findByIdAndUpdate(id, { read: true });
    } else {
      const n = inMemoryNotifications.find(item => item.id === id || item._id === id);
      if (n) n.read = true;
    }

    return res.status(200).json({ success: true, message: 'Notification marked as read' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
