import { Router } from 'express';
import aiRoutes from './aiRoutes.js';
import analyticsRoutes from './analyticsRoutes.js';
import authRoutes from './authRoutes.js';
import challengeRoutes from './challengeRoutes.js';
import quizRoutes from './quizRoutes.js';

const router = Router();

router.get('/health', (req, res) => res.json({ status: 'ok', service: 'EcoVerse API', timestamp: new Date().toISOString() }));
router.use('/auth', authRoutes);
router.use('/challenges', challengeRoutes);
router.use('/quizzes', quizRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/ai', aiRoutes);

export default router;
