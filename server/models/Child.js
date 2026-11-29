const mongoose = require('mongoose');

const childSchema = new mongoose.Schema(
  {
    childCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    aliasName: {
      type: String,
      default: '',
    },
    grade: {
      type: String,
      required: true,
      default: 'Grade 7',
    },
    age: {
      type: Number,
      default: 12,
    },
    gender: {
      type: String,
      default: 'Prefer not to say',
    },
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      default: null,
    },
    parentUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    parentName: {
      type: String,
      required: true,
      trim: true,
    },
    parentPhone: {
      type: String,
      required: true,
      trim: true,
    },
    parentConsentGiven: {
      type: Boolean,
      required: true,
      default: true,
    },
    consentDate: {
      type: Date,
      default: Date.now,
    },
    subjectsNeedingSupport: {
      type: [String],
      required: true,
      default: ['Mathematics', 'Science'],
    },
    learningDifficulties: {
      type: String,
      default: 'Requires conceptual reinforcement and guided homework practice.',
    },
    preferredMode: {
      type: String,
      enum: ['Online', 'Offline', 'Hybrid'],
      default: 'Online',
    },
    location: {
      type: String,
      default: 'Chennai, Tamil Nadu',
    },
    preferredSchedule: {
      type: String,
      default: 'Weekdays 5:00 PM - 6:30 PM',
    },
    status: {
      type: String,
      enum: ['Pending Request', 'Requested', 'Assigned', 'In Tutoring', 'Completed'],
      default: 'Pending Request',
    },
    currentTutor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Volunteer',
      default: null,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

childSchema.methods.toSafeObject = function () {
  return {
    _id: this._id,
    childCode: this.childCode,
    aliasName: this.aliasName || `Student ${this.childCode}`,
    grade: this.grade,
    age: this.age,
    subjectsNeedingSupport: this.subjectsNeedingSupport,
    learningDifficulties: this.learningDifficulties,
    preferredMode: this.preferredMode,
    location: this.location,
    preferredSchedule: this.preferredSchedule,
    status: this.status,
    organization: this.organization,
  };
};

module.exports = mongoose.model('Child', childSchema);
