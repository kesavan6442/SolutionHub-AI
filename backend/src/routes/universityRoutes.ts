import { Router } from 'express';
import { getUniversities, getUniversityById, createUniversity } from '../controllers/universityController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getUniversities);
router.get('/:id', getUniversityById);
router.post('/', protect, authorize('ADMIN', 'UNIVERSITY_ADMIN'), createUniversity);

export default router;
