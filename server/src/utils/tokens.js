import jwt from 'jsonwebtoken';

export function signAccessToken(user) {
  return jwt.sign({ sub: user._id, role: user.role, school: user.school }, process.env.JWT_ACCESS_SECRET || 'dev-access-secret', { expiresIn: '15m' });
}

export function signRefreshToken(user) {
  return jwt.sign({ sub: user._id }, process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret', { expiresIn: '7d' });
}
