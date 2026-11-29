const mongoose = require('mongoose');

const organizationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    organizationName: {
      type: String,
      required: true,
      trim: true,
    },
    organizationType: {
      type: String,
      enum: ['NGO', 'School', 'Community Center', 'Shelter Home'],
      default: 'NGO',
    },
    registrationNumber: {
      type: String,
      default: '',
    },
    contactPerson: {
      type: String,
      required: true,
    },
    contactPhone: {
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
    description: {
      type: String,
      default: '',
    },
    childrenCount: {
      type: Number,
      default: 0,
    },
    verified: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Organization', organizationSchema);
