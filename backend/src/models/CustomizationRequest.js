const mongoose = require('mongoose');

const requirementItemSchema = new mongoose.Schema(
  {
    key: String,
    label: String,
    value: String,
    status: {
      type: String,
      enum: ['Pending', 'Pending confirmation', 'Accepted', 'Not Available', 'Alternative Suggested', 'Completed'],
      default: 'Pending',
    },
    sellerNote: { type: String, default: '' },
    needsConfirmation: { type: Boolean, default: false },
  },
  { _id: true }
);

const customizationRequestSchema = new mongoose.Schema(
  {
    requestNumber: {
      type: String,
      unique: true,
      required: true,
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
    },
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
    quantity: {
      type: Number,
      default: 100,
    },
    requestedChanges: [requirementItemSchema],
    referenceImages: [{ type: String }],
    budget: {
      type: Number,
      default: 0,
    },
    deliveryRequirements: {
      type: String,
      default: '',
    },
    sellerComments: {
      type: String,
      default: '',
    },
    estimatedAdditionalCharges: {
      type: Number,
      default: 0,
    },
    estimatedCompletionTime: {
      type: String,
      default: '7-10 business days',
    },
    status: {
      type: String,
      enum: [
        'New Request',
        'Under Discussion',
        'Seller Reviewing',
        'Proposal Sent',
        'Revision Requested',
        'Approved',
        'Rejected',
        'Completed',
      ],
      default: 'New Request',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CustomizationRequest', customizationRequestSchema);
