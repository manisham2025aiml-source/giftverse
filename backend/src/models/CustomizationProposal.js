const mongoose = require('mongoose');

const customizationProposalSchema = new mongoose.Schema(
  {
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CustomizationRequest',
      required: true,
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    originalProductImage: { type: String, default: '' },
    proposedDesignImage: { type: String, default: '' },
    isConceptPreview: { type: Boolean, default: false },
    specifications: {
      type: String,
      required: true,
    },
    customizationDetails: [{ type: String }],
    additionalMaterials: [{ type: String }],
    baseUnitPrice: { type: Number, required: true },
    customizationCharges: { type: Number, default: 0 },
    unitPrice: { type: Number, required: true },
    bulkQuantity: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    estimatedProductionTime: { type: String, default: '7 business days' },
    deliveryEstimate: { type: String, default: '10-12 business days' },
    revisionNumber: { type: Number, default: 1 },
    revisionNotes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Sent', 'Revision Requested', 'Approved', 'Rejected', 'Superseded'],
      default: 'Sent',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CustomizationProposal', customizationProposalSchema);
