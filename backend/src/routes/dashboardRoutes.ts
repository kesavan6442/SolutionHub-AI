import { Router } from 'express';
import { getDashboardStats, getAdminUsers } from '../controllers/dashboardController';

const router = Router();

router.get('/stats', getDashboardStats);
router.get('/admin/users', getAdminUsers);

export default router;
