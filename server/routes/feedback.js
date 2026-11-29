const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  try {
    const { targetVolunteerId, targetOrgId, feedbackType, rating, title, message } = req.body;

    const feedback = new Feedback({
      submittedBy: req.user._id,
      senderName: req.user.name,
      senderRole: req.user.role,
      targetVolunteer: targetVolunteerId || null,
      targetOrganization: targetOrgId || null,
      feedbackType: feedbackType || 'Volunteer Review',
      rating: rating ? Number(rating) : 5,
      title: title || 'Feedback submission',
      message: message || 'Great experience with tutor support.',
    });

    await feedback.save();

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully!',
      feedback,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
