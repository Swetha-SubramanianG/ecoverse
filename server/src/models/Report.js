import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  scope: { type: String, enum: ['School', 'District', 'State', 'NGO'], required: true },
  title: String,
  generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  metrics: Object,
  narrative: String,
  fileUrl: String
}, { timestamps: true });

export default mongoose.model('Report', reportSchema);
