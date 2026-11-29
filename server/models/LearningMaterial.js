const mongoose = require('mongoose');

const learningMaterialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      default: 'Mathematics',
    },
    gradeLevel: {
      type: String,
      required: true,
      default: 'All Grades',
    },
    description: {
      type: String,
      default: '',
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileName: {
      type: String,
      default: 'document.pdf',
    },
    fileType: {
      type: String,
      default: 'application/pdf',
    },
    fileSize: {
      type: String,
      default: '1.2 MB',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    uploaderName: {
      type: String,
      default: 'YRC Volunteer',
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('LearningMaterial', learningMaterialSchema);
