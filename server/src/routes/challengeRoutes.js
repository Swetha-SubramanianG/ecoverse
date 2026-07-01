import { Router } from 'express';
import { activitySchema, challengeSchema, createChallenge, listChallenges, reviewActivity, reviewSchema, submitActivity } from '../controllers/challengeController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/', authenticate, listChallenges);
router.post('/', authenticate, authorize('Teacher', 'School Administrator', 'NGO Coordinator', 'Government Officer', 'Admin'), validate(challengeSchema), createChallenge);
router.post('/activities', authenticate, authorize('Student', 'Admin'), validate(activitySchema), submitActivity);
router.patch('/activities/:id/review', authenticate, authorize('Teacher', 'School Administrator', 'NGO Coordinator', 'Admin'), validate(reviewSchema), reviewActivity);

export default router;
