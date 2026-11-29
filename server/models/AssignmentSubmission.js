const mongoose = require('mongoose');

const assignmentSubmissionSchema = new mongoose.Schema(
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
    title: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    homeworkDetails: {
      type: String,
      default: '',
    },
    dueDate: {
      type: Date,
    },
    submissionText: {
      type: String,
      default: '',
    },
    attachmentUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Assigned', 'Submitted', 'Reviewed'],
      default: 'Assigned',
    },
    submittedAt: {
      type: Date,
      default: null,
    },
    gradeScore: {
      type: String,
      default: '',
    },
    volunteerFeedback: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('AssignmentSubmission', assignmentSubmissionSchema);
