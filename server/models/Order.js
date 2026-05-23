import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
    unit: { type: String, default: 'kg' },
    pricePerUnit: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    deliveryAddress: {
      line1: String,
      district: String,
      state: String,
      pincode: String,
    },
    status: {
      type: String,
      enum: ['placed', 'accepted', 'rejected', 'packed', 'in_transit', 'delivered', 'cancelled'],
      default: 'placed',
    },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  },
  { timestamps: true },
);

orderSchema.index({ buyerId: 1, createdAt: -1 });
orderSchema.index({ farmerId: 1, status: 1 });

export default mongoose.model('Order', orderSchema);
