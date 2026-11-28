const mongoose = require('mongoose');

const volunteerAssignmentSchema = new mongoose.Schema(
  {
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Volunteer is required'],
    },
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
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'AssignedBy is required'],
    },
    pickupStatus: {
      type: String,
      enum: ['pending', 'en_route', 'collected'],
      default: 'pending',
    },
    deliveryStatus: {
      type: String,
      enum: ['pending', 'en_route', 'delivered'],
      default: 'pending',
    },
    pickupTime: {
      type: Date,
    },
    deliveryTime: {
      type: Date,
    },
    pickupProofImage: {
      type: String,
    },
    deliveryProofImage: {
      type: String,
    },
    volunteerNotes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    hoursLogged: {
      type: Number,
      default: 0,
      min: [0, 'Hours logged cannot be negative'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
volunteerAssignmentSchema.index({ volunteer: 1, createdAt: -1 });
volunteerAssignmentSchema.index({ donation: 1 });

module.exports = mongoose.model('VolunteerAssignment', volunteerAssignmentSchema);
