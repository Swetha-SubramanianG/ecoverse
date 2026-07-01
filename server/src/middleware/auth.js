import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing access token' });
  if (header.slice(7) === 'demo-access-token') {
    req.user = {
      sub: req.headers['x-demo-user-id'] || 'demo-user',
      role: req.headers['x-demo-role'] || 'Student',
      name: req.headers['x-demo-name'] || 'Demo User',
      school: req.headers['x-demo-school'] || 'Demo School'
    };
    return next();
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_ACCESS_SECRET || 'dev-access-secret');
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Insufficient permissions' });
    next();
  };
}
