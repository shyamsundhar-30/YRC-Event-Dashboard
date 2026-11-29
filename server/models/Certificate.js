const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true,
    },
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Volunteer',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    volunteerName: {
      type: String,
      required: true,
    },
    collegeName: {
      type: String,
      required: true,
    },
    verifiedHours: {
      type: Number,
      required: true,
    },
    completedSessions: {
      type: Number,
      required: true,
    },
    issueDate: {
      type: Date,
      default: Date.now,
    },
    issuedByCoordinator: {
      type: String,
      default: 'Dr. R. Ramanathan, Youth Red Cross (YRC) Program Officer',
    },
    honorsTitle: {
      type: String,
      default: 'Excellence in Community Educational Service',
    },
    isValid: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Certificate', certificateSchema);
