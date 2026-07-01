import mongoose from 'mongoose';

const ngoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  registrationNumber: { type: String, unique: true, sparse: true },
  coordinator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  districts: [String],
  campaigns: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }],
  verified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('NGO', ngoSchema);
