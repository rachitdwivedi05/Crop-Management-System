import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema(
  {
    cropName: { type: String, required: true, trim: true },
    cropType: { type: String, required: true, trim: true },
    sowingDate: { type: Date, required: true },
    harvestDate: { type: Date, required: true },
    irrigationStatus: { type: String, default: 'Scheduled' },
    fertilizerUsed: { type: String, default: 'Organic mix' },
    expectedYield: { type: Number, default: 0 },
    diseaseStatus: { type: String, default: 'Healthy' },
    cropImage: { type: String, default: '' },
    status: { type: String, enum: ['Healthy', 'Irrigating', 'Harvest Ready', 'Monitoring', 'Needs Care'], default: 'Healthy' },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    acreage: { type: Number, default: 0 },
    field: { type: String, default: 'Primary Field' },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isListedForSale: { type: Boolean, default: false },
  },
  { timestamps: true },
);

cropSchema.index({ cropName: 'text', cropType: 'text', field: 'text', diseaseStatus: 'text' });

export default mongoose.model('Crop', cropSchema);
