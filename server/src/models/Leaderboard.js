import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema({
  scope: { type: String, enum: ['Student', 'Class', 'School', 'District', 'State'], required: true },
  period: { type: String, enum: ['Monthly', 'Yearly', 'Season'], required: true },
  entries: [{
    entityId: mongoose.Schema.Types.ObjectId,
    name: String,
    rank: Number,
    xp: Number,
    carbonSavedKg: Number
  }],
  startsAt: Date,
  endsAt: Date
}, { timestamps: true });

export default mongoose.model('Leaderboard', leaderboardSchema);
