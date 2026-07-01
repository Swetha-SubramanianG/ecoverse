import { Router } from 'express';
import { createQuiz, getQuiz, listQuizzes, quizSchema, submitQuiz, submitQuizSchema } from '../controllers/quizController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/', authenticate, listQuizzes);
router.post('/', authenticate, authorize('Teacher', 'School Administrator', 'Admin'), validate(quizSchema), createQuiz);
router.get('/:id', authenticate, getQuiz);
router.post('/:id/submit', authenticate, authorize('Student', 'Admin'), validate(submitQuizSchema), submitQuiz);

export default router;
