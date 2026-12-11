const mongoose = require('mongoose');

const artisanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    studioName: {
      type: String,
      required: true,
      trim: true,
    },
    sellerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    location: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      default: 'Tamil Nadu',
    },
    craftCategory: {
      type: String,
      required: true,
    },
    story: {
      type: String,
      required: true,
    },
    yearsOfExperience: {
      type: Number,
      default: 10,
    },
    artisansSupported: {
      type: Number,
      default: 12,
    },
    avatarUrl: {
      type: String,
      default: '',
    },
    verifiedLocalSourcing: {
      type: Boolean,
      default: true,
    },
    isSampleDemo: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Artisan', artisanSchema);
