const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
    },
    quotationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quotation',
    },
    hamperId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hamper',
    },
    campaignName: {
      type: String,
      default: 'Corporate Gifting Order',
    },
    totalHampers: {
      type: Number,
      required: true,
      min: 1,
    },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        unitPrice: Number,
        quantity: Number,
        approvedProposalId: { type: mongoose.Schema.Types.ObjectId, ref: 'CustomizationProposal' },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
    },
    deliveryAddress: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Placed', 'Confirmed', 'In Production', 'Packed', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Placed',
    },
    statusHistory: [
      {
        status: String,
        note: String,
        updatedAt: { type: Date, default: Date.now },
      },
    ],
    qrSlug: {
      type: String,
      unique: true,
      sparse: true,
    },
    senderMessage: {
      type: String,
      default: 'Thank you for being part of our journey toward a greener tomorrow.',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
