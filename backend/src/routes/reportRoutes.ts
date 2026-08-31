import { Router } from 'express';
import { createReport, getReports } from '../controllers/reportController';

const router = Router();

router.post('/', createReport);
router.get('/', getReports);

export default router;
