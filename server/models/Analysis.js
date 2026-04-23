import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: String,
  score: Number,
  level: String,
  skills: [String],
  questions: [String],
  recommendations: [String],
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('Analysis', analysisSchema);
