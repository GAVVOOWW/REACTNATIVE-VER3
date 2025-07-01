import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['On Process', 'Delivered', 'Requesting for Refund', 'Refunded'],
    default: 'On Process'
  },
  transactionId: { type: String },
  transactionHash: { type: String, unique: true, sparse: true },

  // Payment and Price Details
  amount: { type: Number, required: true },
  shippingFee: { type: Number, default: 0 },
  paymentType: { type: String, enum: ['full_payment', 'down_payment'], default: 'full_payment' },
  paymentStatus: { type: String, enum: ['pending', 'partially_paid', 'fully_paid', 'failed'], default: 'pending' },
  amountPaid: { type: Number, default: 0 },
  remainingBalance: { type: Number, default: 0 },

  items: [
    {
      item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      customizations: { type: mongoose.Schema.Types.Mixed }
    }
  ],
  address: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  shippingAddress: {
    fullName: String,
    addressLine1: String,
    city: String,
    state: String,
    postalCode: String,
    phone: String,
  },
  deliveryProof: {
    type: String, // URL/path to the delivery proof image
    default: null
  },
  deliveryDate: {
    type: Date,
    default: null
  }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);