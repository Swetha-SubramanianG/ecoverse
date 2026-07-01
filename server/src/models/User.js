import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const roles = ['Student', 'Teacher', 'School Administrator', 'NGO Coordinator', 'Government Officer', 'Parent', 'Admin'];

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8 },
  role: { type: String, enum: roles, default: 'Student', index: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  parentOf: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  avatarUrl: String,
  xp: { type: Number, default: 0 },
  coins: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  carbonSavedKg: { type: Number, default: 0 },
  badges: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Badge' }],
  refreshTokens: [String],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model('User', userSchema);
