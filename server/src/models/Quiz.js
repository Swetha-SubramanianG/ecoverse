import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String,
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
  explanation: String
}, { _id: false });

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true, index: true },
  module: String,
  classLevel: String,
  timeLimitSeconds: { type: Number, default: 420 },
  questions: [questionSchema],
  xpReward: { type: Number, default: 100 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Quiz', quizSchema);
