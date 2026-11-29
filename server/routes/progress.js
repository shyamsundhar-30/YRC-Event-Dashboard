const express = require('express');
const router = express.Router();
const StudentProgress = require('../models/StudentProgress');
const Child = require('../models/Child');
const Volunteer = require('../models/Volunteer');
const { protect } = require('../middleware/auth');

router.get('/all', protect, async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === 'volunteer') {
      const vol = await Volunteer.findOne({ user: req.user._id });
      if (vol) filter.volunteer = vol._id;
    }

    const records = await StudentProgress.find(filter)
      .populate('child', 'childCode grade subjectsNeedingSupport aliasName')
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name' },
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: records.length,
      records,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/record', protect, async (req, res) => {
  try {
    const {
      childId,
      subject,
      topicsCompleted,
      assignmentPerformance,
      attendanceRate,
      learningImprovementScore,
      tutorFeedback,
      keyStrengths,
      areasForImprovement,
      assessmentMonth,
    } = req.body;

    let volunteerId = null;
    if (req.user.role === 'volunteer') {
      const vol = await Volunteer.findOne({ user: req.user._id });
      if (vol) volunteerId = vol._id;
    }
    if (!volunteerId) {
      const defaultVol = await Volunteer.findOne();
      volunteerId = defaultVol ? defaultVol._id : null;
    }

    const newProgress = new StudentProgress({
      child: childId,
      volunteer: volunteerId,
      subject: subject || 'Mathematics',
      topicsCompleted: Array.isArray(topicsCompleted)
        ? topicsCompleted
        : (topicsCompleted || '').split(',').map((t) => t.trim()).filter(Boolean),
      assignmentPerformance: assignmentPerformance ? Number(assignmentPerformance) : 85,
      attendanceRate: attendanceRate ? Number(attendanceRate) : 90,
      learningImprovementScore: learningImprovementScore ? Number(learningImprovementScore) : 8,
      tutorFeedback: tutorFeedback || 'Consistent progress shown in solving conceptual problems.',
      keyStrengths: keyStrengths || 'Quick grasp of fundamentals and active participation',
      areasForImprovement: areasForImprovement || 'Needs extra practice in speed tests',
      assessmentMonth: assessmentMonth || 'November 2026',
      recordedBy: req.user._id,
    });

    await newProgress.save();

    res.status(201).json({
      success: true,
      message: 'Student progress evaluation recorded successfully!',
      progress: newProgress,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
