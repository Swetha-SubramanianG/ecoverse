import mongoose from 'mongoose';

const schoolSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  district: { type: String, required: true, index: true },
  state: { type: String, required: true, index: true },
  type: { type: String, enum: ['School', 'College'], default: 'School' },
  departments: [String],
  totalXp: { type: Number, default: 0 },
  carbonSavedKg: { type: Number, default: 0 },
  treesPlanted: { type: Number, default: 0 },
  location: {
    lat: Number,
    lng: Number
  }
}, { timestamps: true });

export default mongoose.model('School', schoolSchema);
