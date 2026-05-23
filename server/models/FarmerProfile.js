import mongoose from 'mongoose';

const farmerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    farmName: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    village: { type: String, trim: true },
    acreage: { type: Number, default: 0 },
    primaryCrops: [{ type: String }],
    documents: [{ type: String }],
    verificationStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
    rating: { type: Number, default: 0 },
    totalSales: { type: Number, default: 0 },
  },
  { timestamps: true },
);

farmerProfileSchema.index({ state: 1, district: 1, verificationStatus: 1 });

export default mongoose.model('FarmerProfile', farmerProfileSchema);
