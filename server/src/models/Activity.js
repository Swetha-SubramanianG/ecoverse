import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', index: true },
  notes: String,
  proofUrls: [String],
  location: { lat: Number, lng: Number },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending', index: true },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewNotes: String,
  xpAwarded: { type: Number, default: 0 },
  impact: {
    carbonSavedKg: { type: Number, default: 0 },
    plasticReducedKg: { type: Number, default: 0 },
    waterSavedL: { type: Number, default: 0 },
    energySavedKwh: { type: Number, default: 0 },
    treesPlanted: { type: Number, default: 0 }
  }
}, { timestamps: true });

export default mongoose.model('Activity', activitySchema);
