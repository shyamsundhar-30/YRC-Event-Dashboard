const mongoose = require('mongoose');

const deliveryRecordSchema = new mongoose.Schema({
  donation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FoodDonation',
    required: [true, 'Donation reference is required'],
  },
  request: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FoodRequest',
    required: [true, 'Request reference is required'],
  },
  assignment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VolunteerAssignment',
  },
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Donor reference is required'],
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Receiver reference is required'],
  },
  volunteer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  foodName: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  quantityUnit: {
    type: String,
    required: true,
  },
  servings: {
    type: Number,
    required: true,
  },
  pickupAddress: {
    type: String,
    required: true,
  },
  deliveryAddress: {
    type: String,
    required: true,
  },
  deliveryConfirmedByNGO: {
    type: Boolean,
    default: false,
  },
  confirmedAt: {
    type: Date,
  },
  feedback: {
    type: String,
    trim: true,
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes
deliveryRecordSchema.index({ donor: 1, createdAt: -1 });
deliveryRecordSchema.index({ receiver: 1, createdAt: -1 });
deliveryRecordSchema.index({ volunteer: 1, createdAt: -1 });

module.exports = mongoose.model('DeliveryRecord', deliveryRecordSchema);
