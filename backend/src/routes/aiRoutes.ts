import { Router } from 'express';
import {
  classify,
  checkDuplicates,
  rootCause,
  matchProjects,
  analyzeFullChallenge,
} from '../controllers/aiController';

const router = Router();

router.post('/classify', classify);
router.post('/duplicate-check', checkDuplicates);
router.post('/root-cause', rootCause);
router.post('/match-projects', matchProjects);
router.post('/analyze-challenge', analyzeFullChallenge);

export default router;
