import { z } from 'zod';
import User from '../models/User.js';
import { signAccessToken, signRefreshToken } from '../utils/tokens.js';

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(['Student', 'Teacher', 'School Administrator', 'NGO Coordinator', 'Government Officer', 'Parent']).default('Student')
  })
});

export const loginSchema = z.object({
  body: z.object({ email: z.string().email(), password: z.string().min(8) })
});

export async function register(req, res, next) {
  try {
    const user = await User.create(req.validated.body);
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    user.refreshTokens.push(refreshToken);
    await user.save();
    res.status(201).json({ user: sanitizeUser(user), accessToken, refreshToken });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const user = await User.findOne({ email: req.validated.body.email, isActive: true });
    if (!user || !(await user.comparePassword(req.validated.body.password))) return res.status(401).json({ message: 'Invalid credentials' });
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    user.refreshTokens.push(refreshToken);
    await user.save();
    res.json({ user: sanitizeUser(user), accessToken, refreshToken });
  } catch (error) {
    next(error);
  }
}

export function me(req, res) {
  res.json({ user: req.user });
}

function sanitizeUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role, xp: user.xp, coins: user.coins, level: user.level };
}
