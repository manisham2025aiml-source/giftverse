const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    certificateNumber: {
      type: String,
      unique: true,
      required: true,
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    companyName: String,
    plasticAvoidedKgEstimate: Number,
    carbonSavedKgEstimate: Number,
    localArtisansSupportedCount: Number,
    treesPlantedEstimate: Number,
    avgEcoScore: Number,
    methodologyNote: {
      type: String,
      default:
        'Estimated impact calculated using GIFTVERSE AI documented formulas based on declared product materials, reusable packaging weights, and verified artisan participation.',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);
