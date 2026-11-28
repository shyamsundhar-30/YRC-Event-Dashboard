const mongoose = require('mongoose');

const ngoProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
    unique: true,
  },
  organizationName: {
    type: String,
    required: [true, 'Organization name is required'],
    trim: true,
  },
  registrationNumber: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  website: {
    type: String,
    trim: true,
  },
  operatingAreas: [
    {
      type: String,
      trim: true,
    },
  ],
  beneficiaryCount: {
    type: Number,
    min: [0, 'Beneficiary count cannot be negative'],
  },
  foundedYear: {
    type: Number,
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending',
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  verifiedAt: {
    type: Date,
  },
  documents: [
    {
      type: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('NGOProfile', ngoProfileSchema);
