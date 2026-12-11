const mongoose = require('mongoose');

const hamperItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    quantity: {
      type: Number,
      default: 1,
      min: 1,
    },
    unitPrice: {
      type: Number,
      required: true,
    },
    customizationNote: {
      type: String,
      default: '',
    },
    approvedProposalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CustomizationProposal',
    },
  },
  { _id: false }
);

const hamperSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
    },
    occasion: {
      type: String,
      default: 'Corporate Appreciation',
    },
    theme: {
      type: String,
      default: 'Sustainable Luxury',
    },
    boxStyle: {
      type: String,
      default: 'Handwoven Bamboo Keepsake Box',
    },
    ribbonColor: {
      type: String,
      default: '#C9A96E',
    },
    companyLogoUrl: {
      type: String,
      default: '',
    },
    greetingMessage: {
      type: String,
      default: 'With gratitude for your dedication and craft.',
    },
    items: [hamperItemSchema],
    packagingCost: {
      type: Number,
      default: 120,
    },
    customizationCost: {
      type: Number,
      default: 0,
    },
    totalPerHamper: {
      type: Number,
      default: 0,
    },
    avgEcoScore: {
      type: Number,
      default: 80,
    },
    totalWeightGrams: {
      type: Number,
      default: 0,
    },
    boxCapacityGrams: {
      type: Number,
      default: 3500,
    },
    isAiGenerated: {
      type: Boolean,
      default: false,
    },
    aiRationale: {
      type: String,
      default: '',
    },
    isTemplate: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hamper', hamperSchema);
