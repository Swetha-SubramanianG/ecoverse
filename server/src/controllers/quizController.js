import { z } from 'zod';
import mongoose from 'mongoose';
import { demoQuizzes, quizAttempts } from '../data/demoStore.js';
import Quiz from '../models/Quiz.js';
import User from '../models/User.js';

export const quizSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    subject: z.string().min(2),
    module: z.string().min(2),
    classLevel: z.string().min(2),
    timeLimitSeconds: z.number().int().positive().default(420),
    xpReward: z.number().int().positive().default(100),
    questions: z.array(z.object({
      question: z.string(),
      options: z.array(z.string()).min(2),
      answer: z.string(),
      difficulty: z.enum(['Easy', 'Medium', 'Hard']).default('Easy'),
      explanation: z.string().optional()
    })).min(1)
  })
});

export const submitQuizSchema = z.object({
  params: z.object({ id: z.string() }),
  body: z.object({ answers: z.array(z.string()) })
});

export async function listQuizzes(req, res, next) {
  try {
    const { subject } = req.query;
    if (!hasDatabase()) {
      const data = demoQuizzes
        .filter((quiz) => !subject || quiz.subject === subject)
        .map(stripAnswers)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json({ data, subjects: getSubjects(demoQuizzes) });
    }
    const query = subject ? { subject } : {};
    const data = await Quiz.find(query).select('-questions.answer').sort({ createdAt: -1 });
    res.json({ data, subjects: await Quiz.distinct('subject') });
  } catch (error) {
    next(error);
  }
}

export async function getQuiz(req, res, next) {
  try {
    if (!hasDatabase()) {
      const quiz = demoQuizzes.find((item) => item._id === req.params.id);
      if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
      return res.json({ data: req.user.role === 'Student' ? stripAnswers(quiz) : quiz });
    }
    const quiz = await Quiz.findById(req.params.id).select(req.user.role === 'Student' ? '-questions.answer' : '');
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json({ data: quiz });
  } catch (error) {
    next(error);
  }
}

export async function createQuiz(req, res, next) {
  try {
    if (!hasDatabase()) {
      const quiz = {
        _id: `quiz-${Date.now()}`,
        ...req.validated.body,
        createdBy: req.user.sub,
        createdByName: req.user.name,
        createdAt: new Date().toISOString()
      };
      demoQuizzes.unshift(quiz);
      req.app.get('io')?.emit('quiz:created', { quizId: quiz._id, subject: quiz.subject });
      return res.status(201).json({ data: quiz });
    }
    const quiz = await Quiz.create({ ...req.validated.body, createdBy: req.user.sub });
    res.status(201).json({ data: quiz });
  } catch (error) {
    next(error);
  }
}

export async function submitQuiz(req, res, next) {
  try {
    if (!hasDatabase()) {
      const quiz = demoQuizzes.find((item) => item._id === req.validated.params.id);
      if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
      const result = scoreQuiz(quiz, req.validated.body.answers);
      quizAttempts.push({ quizId: quiz._id, student: req.user.sub, ...result, submittedAt: new Date().toISOString() });
      return res.json(result);
    }
    const quiz = await Quiz.findById(req.validated.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    const result = scoreQuiz(quiz, req.validated.body.answers);
    const xp = result.xpAwarded;
    await User.findByIdAndUpdate(req.user.sub, { $inc: { xp, coins: Math.floor(xp / 10) } });
    res.json(result);
  } catch (error) {
    next(error);
  }
}

function hasDatabase() {
  return mongoose.connection.readyState === 1;
}

function stripAnswers(quiz) {
  return {
    ...quiz,
    questions: quiz.questions.map(({ answer, ...question }) => question)
  };
}

function getSubjects(quizzes) {
  return [...new Set(quizzes.map((quiz) => quiz.subject))].sort();
}

function scoreQuiz(quiz, answers) {
  const correctAnswers = quiz.questions.map((question) => question.answer);
  const correct = quiz.questions.reduce((total, question, index) => total + (question.answer === answers[index] ? 1 : 0), 0);
  const xpAwarded = Math.round((correct / quiz.questions.length) * quiz.xpReward);
  return {
    score: correct,
    total: quiz.questions.length,
    xpAwarded,
    correctAnswers,
    percentage: Math.round((correct / quiz.questions.length) * 100)
  };
}
