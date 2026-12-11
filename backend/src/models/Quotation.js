const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema(
  {
    quotationNumber: {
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
    hamperId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hamper',
    },
    title: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    lineItems: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        unitPrice: Number,
        quantityPerHamper: Number,
        customizationChargePerUnit: { type: Number, default: 0 },
        lineTotal: Number,
        approvedProposalId: { type: mongoose.Schema.Types.ObjectId, ref: 'CustomizationProposal' },
      },
    ],
    packagingChargePerHamper: { type: Number, default: 120 },
    customizationChargePerHamper: { type: Number, default: 0 },
    deliveryCharge: { type: Number, default: 0 },
    bulkDiscountPercent: { type: Number, default: 0 },
    bulkDiscountAmount: { type: Number, default: 0 },
    subtotal: { type: Number, required: true },
    taxableAmount: { type: Number, required: true },
    gstPercent: { type: Number, default: 18 },
    gstAmount: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
    perHamperCost: { type: Number, required: true },
    estimatedDeliveryDays: { type: Number, default: 10 },
    validUntil: { type: Date, required: true },
    status: {
      type: String,
      enum: ['Draft', 'Pending Approval', 'Approved', 'Rejected', 'Converted to Order'],
      default: 'Draft',
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quotation', quotationSchema);
