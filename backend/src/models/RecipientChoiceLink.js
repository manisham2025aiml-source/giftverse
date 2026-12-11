const mongoose = require('mongoose');

const recipientChoiceLinkSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      unique: true,
      required: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    campaignTitle: {
      type: String,
      required: true,
    },
    occasion: {
      type: String,
      default: 'Diwali Corporate Gifting',
    },
    options: [
      {
        hamperId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hamper' },
        title: String,
        description: String,
        ecoScore: Number,
        dietaryTag: String,
        regionTag: String,
        imageUrl: String,
      },
    ],
    submissions: [
      {
        recipientName: String,
        recipientEmail: String,
        region: String,
        dietaryPreference: String,
        chosenOptionIndex: Number,
        chosenTitle: String,
        shippingAddress: String,
        submittedAt: { type: Date, default: Date.now },
      },
    ],
    expiresAt: Date,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RecipientChoiceLink', recipientChoiceLinkSchema);
