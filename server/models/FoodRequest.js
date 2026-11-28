const mongoose = require('mongoose');

const foodRequestSchema = new mongoose.Schema({
  donation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FoodDonation',
    required: [true, 'Donation reference is required'],
  },
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Requester is required'],
  },
  requestMessage: {
    type: String,
    trim: true,
    maxlength: [500, 'Request message cannot exceed 500 characters'],
  },
  requestedQuantity: {
    type: Number,
    required: [true, 'Requested quantity is required'],
    min: [1, 'Requested quantity must be at least 1'],
  },
  beneficiariesCount: {
    type: Number,
    required: [true, 'Beneficiaries count is required'],
    min: [1, 'Beneficiaries count must be at least 1'],
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending',
  },
  rejectionReason: {
    type: String,
    trim: true,
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  approvedAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes
foodRequestSchema.index({ donation: 1, requester: 1 });
foodRequestSchema.index({ status: 1 });

module.exports = mongoose.model('FoodRequest', foodRequestSchema);
