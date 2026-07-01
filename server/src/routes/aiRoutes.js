import { Router } from 'express';
import { aiPromptSchema, generateQuiz, tutor } from '../controllers/aiController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post('/tutor', authenticate, validate(aiPromptSchema), tutor);
router.post('/quiz-generator', authenticate, validate(aiPromptSchema), generateQuiz);

export default router;
