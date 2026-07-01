import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['EcoCoins', 'Certificate', 'SchoolAward', 'LeaderboardPrize'], required: true },
  description: String,
  costCoins: { type: Number, default: 0 },
  issuedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  activeFrom: Date,
  activeUntil: Date
}, { timestamps: true });

export default mongoose.model('Reward', rewardSchema);
