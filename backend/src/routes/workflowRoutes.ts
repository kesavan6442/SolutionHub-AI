import { Router } from 'express';
import {
  joinProject,
  respondJoinRequest,
  requestMentorship,
  requestCollaboration,
  updateProgress,
  completeProjectAndRecordImpact,
  getMatchmakingRecommendations,
} from '../controllers/workflowController';

const router = Router();

router.post('/projects/:id/join', joinProject);
router.put('/projects/:id/join/:requestId', respondJoinRequest);
router.post('/projects/:id/mentor', requestMentorship);
router.post('/projects/:id/collaborate', requestCollaboration);
router.put('/projects/:id/progress', updateProgress);
router.post('/projects/:id/complete', completeProjectAndRecordImpact);
router.get('/recommendations', getMatchmakingRecommendations);

export default router;
