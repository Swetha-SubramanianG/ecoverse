import mongoose from 'mongoose';

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Trees', 'Waste', 'Water', 'Energy', 'Transport', 'Biodiversity'], required: true },
  xpReward: { type: Number, required: true },
  coinReward: { type: Number, default: 0 },
  proofRequired: { type: String, enum: ['Image', 'GPS', 'Text', 'MeterReading'], default: 'Image' },
  impactFormula: String,
  startsAt: Date,
  endsAt: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Challenge', challengeSchema);
