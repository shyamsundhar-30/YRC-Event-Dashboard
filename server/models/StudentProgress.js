const mongoose = require('mongoose');

const studentProgressSchema = new mongoose.Schema(
  {
    child: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Child',
      required: true,
    },
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Volunteer',
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    topicsCompleted: {
      type: [String],
      default: [],
    },
    assignmentPerformance: {
      type: Number,
      min: 0,
      max: 100,
      default: 85,
    },
    attendanceRate: {
      type: Number,
      min: 0,
      max: 100,
      default: 90,
    },
    learningImprovementScore: {
      type: Number,
      min: 1,
      max: 10,
      default: 8,
    },
    tutorFeedback: {
      type: String,
      required: true,
    },
    keyStrengths: {
      type: String,
      default: '',
    },
    areasForImprovement: {
      type: String,
      default: '',
    },
    assessmentMonth: {
      type: String,
      default: 'November 2026',
    },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('StudentProgress', studentProgressSchema);
