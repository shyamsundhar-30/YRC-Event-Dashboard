const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    collegeName: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    yearOfStudy: {
      type: String,
      required: true,
      default: '2nd Year',
    },
    educationalQualifications: {
      type: String,
      default: '',
    },
    subjects: {
      type: [String],
      default: ['Mathematics', 'English'],
    },
    preferredMode: {
      type: String,
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online',
    },
    availableDays: {
      type: [String],
      default: ['Saturday', 'Sunday'],
    },
    availableTimings: {
      type: String,
      default: '4:00 PM - 6:00 PM',
    },
    teachingExperience: {
      type: String,
      default: 'Student tutor eager to mentor school students',
    },
    bio: {
      type: String,
      default: '',
    },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    verifiedHours: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalSessionsLogged: {
      type: Number,
      default: 0,
      min: 0,
    },
    activeAssignmentsCount: {
      type: Number,
      default: 0,
    },
    badges: {
      type: [String],
      default: ['New Volunteer'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    rejectionReason: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Volunteer', volunteerSchema);
