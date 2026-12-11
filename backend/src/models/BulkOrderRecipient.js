const mongoose = require('mongoose');

const bulkOrderRecipientSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    name: { type: String, required: true },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    department: { type: String, default: 'General' },
    address: { type: String, required: true },
    city: { type: String, default: '' },
    pincode: { type: String, default: '' },
    dietaryPreference: { type: String, default: 'Vegetarian' },
    selectedOption: { type: String, default: '' },
    deliveryStatus: {
      type: String,
      enum: ['Pending', 'Dispatched', 'Delivered'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('BulkOrderRecipient', bulkOrderRecipientSchema);
