import mongoose from 'mongoose';

const diseaseSchema = new mongoose.Schema(
  {
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    cropId: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop' },
    imageUrl: { type: String, required: true },
    diseaseName: { type: String, default: 'Early leaf blight' },
    confidence: { type: Number, default: 87 },
    severity: { type: Number, min: 0, max: 100, default: 62 },
    suggestions: [{ type: String }],
  },
  { timestamps: true },
);

export default mongoose.model('Disease', diseaseSchema);
