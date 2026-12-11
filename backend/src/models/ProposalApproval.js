const mongoose = require('mongoose');

const proposalApprovalSchema = new mongoose.Schema(
  {
    proposalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CustomizationProposal',
      required: true,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    approvalStatus: {
      type: String,
      enum: ['Approved', 'Rejected', 'Revision Requested'],
      required: true,
    },
    comments: {
      type: String,
      default: '',
    },
    approvedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ProposalApproval', proposalApprovalSchema);
