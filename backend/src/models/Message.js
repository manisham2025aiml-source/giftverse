const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
      index: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    senderRole: {
      type: String,
      enum: ['buyer', 'seller', 'admin', 'manager', 'system'],
      required: true,
    },
    messageType: {
      type: String,
      enum: ['text', 'image', 'file', 'voice', 'product_link', 'proposal', 'system'],
      default: 'text',
    },
    messageContent: {
      type: String,
      default: '',
    },
    attachmentUrls: [{ type: String }],
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    readStatus: {
      type: Boolean,
      default: false,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
