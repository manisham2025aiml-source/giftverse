const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
    },
    status: {
      type: String,
      enum: ['Active', 'Proposal Sent', 'Approved', 'Completed', 'Archived'],
      default: 'Active',
    },
    lastMessageText: {
      type: String,
      default: '',
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
    unreadCountCustomer: { type: Number, default: 0 },
    unreadCountSeller: { type: Number, default: 0 },
  },
  { timestamps: true }
);

conversationSchema.index({ customerId: 1, sellerId: 1, productId: 1 });

module.exports = mongoose.model('Conversation', conversationSchema);
