const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    industry: {
      type: String,
      default: 'Technology & Services',
    },
    gstNumber: {
      type: String,
      default: '',
    },
    address: {
      type: String,
      default: '',
    },
    city: {
      type: String,
      default: 'Chennai',
    },
    state: {
      type: String,
      default: 'Tamil Nadu',
    },
    sustainabilityGoal: {
      type: String,
      default: '100% Plastic-Free Corporate Gifting',
    },
    employeeCount: {
      type: Number,
      default: 200,
    },
    isDemo: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
