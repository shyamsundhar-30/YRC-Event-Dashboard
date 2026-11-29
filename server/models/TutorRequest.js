const mongoose = require('mongoose');

const tutorRequestSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
    },
    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Child',
      required: true,
    },
    grade: {
      type: String,
      required: true,
    },
    subjects: {
      type: [String],
      required: true,
    },
    learningDifficulties: {
      type: String,
      required: true,
    },
    preferredMode: {
      type: String,
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online',
    },
    location: {
      type: String,
      required: true,
    },
    preferredSchedule: {
      type: String,
      required: true,
    },
    parentConsentConfirmed: {
      type: Boolean,
      required: true,
      default: true,
    },
    urgencyLevel: {
      type: String,
      enum: ['Normal', 'High', 'Immediate Support Needed'],
      default: 'Normal',
    },
    status: {
      type: String,
      enum: ['Pending Review', 'Approved', 'Assigned', 'Closed', 'Rejected'],
      default: 'Pending Review',
    },
    assignedVolunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Volunteer',
      default: null,
    },
    assignedAt: {
      type: Date,
      default: null,
    },
    coordinatorNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('TutorRequest', tutorRequestSchema);
