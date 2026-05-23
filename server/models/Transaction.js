import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    walletId: { type: mongoose.Schema.Types.ObjectId, ref: 'Wallet', required: true },
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    type: { type: String, enum: ['credit', 'debit', 'hold', 'release'], required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
    reference: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model('Transaction', transactionSchema);
