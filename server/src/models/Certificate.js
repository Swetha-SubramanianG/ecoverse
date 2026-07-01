import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  module: String,
  certificateUrl: String,
  verificationCode: { type: String, unique: true, required: true },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  issuedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Certificate', certificateSchema);
