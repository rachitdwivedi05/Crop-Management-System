import mongoose from 'mongoose';

const marketplaceItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['Buy', 'Sell'], default: 'Sell' },
    price: { type: String, required: true },
    location: { type: String, default: '' },
    image: { type: String, default: '' },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

export default mongoose.model('MarketplaceItem', marketplaceItemSchema);
