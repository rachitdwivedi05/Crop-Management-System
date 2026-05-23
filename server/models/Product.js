import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    cropId: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop' },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    title: { type: String, required: true, trim: true },
    cropName: { type: String, required: true, trim: true },
    variety: { type: String, trim: true },
    description: { type: String, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, enum: ['kg', 'quintal', 'ton', 'crate', 'bag'], default: 'kg' },
    pricePerUnit: { type: Number, required: true, min: 0 },
    location: {
      state: { type: String, required: true },
      district: { type: String, required: true },
      market: { type: String, default: '' },
    },
    images: [{ type: String }],
    qualityGrade: { type: String, enum: ['A+', 'A', 'B', 'Standard'], default: 'A' },
    harvestDate: { type: Date },
    availableFrom: { type: Date, default: Date.now },
    status: { type: String, enum: ['draft', 'active', 'sold_out', 'removed'], default: 'active' },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
);

productSchema.index({ title: 'text', cropName: 'text', 'location.state': 'text', 'location.district': 'text' });
productSchema.index({ farmerId: 1, status: 1, createdAt: -1 });
productSchema.index({ cropName: 1, pricePerUnit: 1 });

export default mongoose.model('Product', productSchema);
