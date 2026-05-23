import mongoose from 'mongoose';

const mandiPriceSchema = new mongoose.Schema(
  {
    crop: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    market: { type: String, required: true, trim: true },
    minPrice: { type: Number, required: true },
    modalPrice: { type: Number, required: true },
    maxPrice: { type: Number, required: true },
    unit: { type: String, default: 'quintal' },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

mandiPriceSchema.index({ crop: 1, state: 1, market: 1, recordedAt: -1 });

export default mongoose.model('MandiPrice', mandiPriceSchema);
