import { z } from 'zod';
import Activity from '../models/Activity.js';
import Challenge from '../models/Challenge.js';
import User from '../models/User.js';

export const challengeSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    category: z.enum(['Trees', 'Waste', 'Water', 'Energy', 'Transport', 'Biodiversity']),
    xpReward: z.number().int().positive(),
    coinReward: z.number().int().nonnegative().default(0),
    proofRequired: z.enum(['Image', 'GPS', 'Text', 'MeterReading']).default('Image'),
    startsAt: z.string().datetime().optional(),
    endsAt: z.string().datetime().optional()
  })
});

export const activitySchema = z.object({
  body: z.object({
    challenge: z.string(),
    notes: z.string().min(5),
    proofUrls: z.array(z.string().url()).default([]),
    impact: z.object({
      carbonSavedKg: z.number().nonnegative().default(0),
      plasticReducedKg: z.number().nonnegative().default(0),
      waterSavedL: z.number().nonnegative().default(0),
      energySavedKwh: z.number().nonnegative().default(0),
      treesPlanted: z.number().int().nonnegative().default(0)
    }).default({})
  })
});

export const reviewSchema = z.object({
  body: z.object({
    status: z.enum(['Approved', 'Rejected']),
    reviewNotes: z.string().optional()
  }),
  params: z.object({ id: z.string() })
});

export async function listChallenges(req, res, next) {
  try {
    const challenges = await Challenge.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ data: challenges });
  } catch (error) {
    next(error);
  }
}

export async function createChallenge(req, res, next) {
  try {
    const challenge = await Challenge.create({ ...req.validated.body, createdBy: req.user.sub });
    res.status(201).json({ data: challenge });
  } catch (error) {
    next(error);
  }
}

export async function submitActivity(req, res, next) {
  try {
    const activity = await Activity.create({ ...req.validated.body, student: req.user.sub, status: 'Pending' });
    req.app.get('io')?.emit('activity:submitted', { activityId: activity._id });
    res.status(201).json({ data: activity });
  } catch (error) {
    next(error);
  }
}

export async function reviewActivity(req, res, next) {
  try {
    const activity = await Activity.findById(req.validated.params.id).populate('challenge');
    if (!activity) return res.status(404).json({ message: 'Activity not found' });
    activity.status = req.validated.body.status;
    activity.reviewedBy = req.user.sub;
    activity.reviewNotes = req.validated.body.reviewNotes;
    if (activity.status === 'Approved') {
      activity.xpAwarded = activity.challenge.xpReward;
      await User.findByIdAndUpdate(activity.student, { $inc: { xp: activity.xpAwarded, coins: Math.floor(activity.xpAwarded / 10), carbonSavedKg: activity.impact.carbonSavedKg } });
    }
    await activity.save();
    req.app.get('io')?.emit('activity:reviewed', { activityId: activity._id, status: activity.status });
    res.json({ data: activity });
  } catch (error) {
    next(error);
  }
}
