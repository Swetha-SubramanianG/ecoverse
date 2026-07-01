import { Router } from 'express';
import { leaderboard, summary } from '../controllers/analyticsController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/summary', authenticate, authorize('Teacher', 'School Administrator', 'NGO Coordinator', 'Government Officer', 'Parent', 'Admin'), summary);
router.get('/leaderboard', authenticate, leaderboard);

export default router;
