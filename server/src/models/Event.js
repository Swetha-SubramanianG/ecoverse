import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organizerType: { type: String, enum: ['School', 'NGO', 'Government'], required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, refPath: 'organizerType' },
  eventType: { type: String, enum: ['Plantation', 'WasteDrive', 'Competition', 'Workshop'], required: true },
  startsAt: Date,
  location: { name: String, lat: Number, lng: Number },
  volunteers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  impact: Object
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
