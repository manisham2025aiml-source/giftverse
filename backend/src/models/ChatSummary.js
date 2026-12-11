const mongoose = require('mongoose');

const chatSummarySchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    extractedRequirements: [{ type: String }],
    sellerResponses: [{ type: String }],
    agreedSpecifications: [{ type: String }],
    pendingQuestions: [{ type: String }],
    pricingDiscussion: { type: String, default: '' },
    nextActions: [{ type: String }],
    isAiGenerated: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ChatSummary', chatSummarySchema);
