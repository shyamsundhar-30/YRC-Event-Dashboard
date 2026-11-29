const express = require('express');
const router = express.Router();
const AssignmentSubmission = require('../models/AssignmentSubmission');
const Volunteer = require('../models/Volunteer');
const Child = require('../models/Child');
const { protect } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === 'volunteer') {
      const vol = await Volunteer.findOne({ user: req.user._id });
      if (vol) filter.volunteer = vol._id;
    } else if (req.user.role === 'parent') {
      const child = await Child.findOne({ parentUser: req.user._id });
      if (child) filter.child = child._id;
    }

    const assignments = await AssignmentSubmission.find(filter)
      .populate('child', 'childCode grade aliasName')
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name' },
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: assignments.length,
      assignments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id/submit', protect, async (req, res) => {
  try {
    const { submissionText } = req.body;
    const assignment = await AssignmentSubmission.findById(req.params.id);
    if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });

    assignment.submissionText = submissionText || 'Completed assignment submission';
    assignment.status = 'Submitted';
    assignment.submittedAt = new Date();

    await assignment.save();

    res.json({
      success: true,
      message: 'Assignment submitted successfully!',
      assignment,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
