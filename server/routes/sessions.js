const express = require('express');
const router = express.Router();
const TutoringSession = require('../models/TutoringSession');
const Volunteer = require('../models/Volunteer');
const Child = require('../models/Child');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === 'volunteer') {
      const vol = await Volunteer.findOne({ user: req.user._id });
      if (vol) filter.volunteer = vol._id;
    } else if (req.user.role === 'ngo') {
      const org = await require('../models/Organization').findOne({ user: req.user._id });
      if (org) filter.organization = org._id;
    } else if (req.user.role === 'parent') {
      const child = await Child.findOne({ parentUser: req.user._id });
      if (child) filter.child = child._id;
    }

    const sessions = await TutoringSession.find(filter)
      .populate('child', 'childCode grade aliasName')
      .populate('organization', 'organizationName city')
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name email phone avatar' },
      })
      .sort({ sessionDate: -1 });

    res.json({
      success: true,
      count: sessions.length,
      sessions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/schedule', protect, async (req, res) => {
  try {
    const {
      childId,
      assignmentId,
      sessionTitle,
      subject,
      grade,
      sessionDate,
      startTime,
      endTime,
      durationHours,
      mode,
      meetingLinkOrVenue,
      topicsCovered,
      homeworkAssigned,
    } = req.body;

    let volunteerId = null;
    if (req.user.role === 'volunteer') {
      const vol = await Volunteer.findOne({ user: req.user._id });
      if (!vol) return res.status(404).json({ success: false, message: 'Volunteer profile not found' });
      volunteerId = vol._id;
    } else if (req.body.volunteerId) {
      volunteerId = req.body.volunteerId;
    } else {
      const defaultVol = await Volunteer.findOne();
      volunteerId = defaultVol ? defaultVol._id : null;
    }

    let targetChild = null;
    if (childId) {
      targetChild = await Child.findById(childId);
    } else {
      targetChild = await Child.findOne();
    }

    const session = new TutoringSession({
      assignment: assignmentId || null,
      volunteer: volunteerId,
      child: targetChild._id,
      organization: targetChild.organization || null,
      sessionTitle: sessionTitle || `Session: ${subject || 'Tutorial'}`,
      subject: subject || targetChild.subjectsNeedingSupport[0] || 'Mathematics',
      grade: grade || targetChild.grade,
      sessionDate: sessionDate ? new Date(sessionDate) : new Date(),
      startTime: startTime || '05:00 PM',
      endTime: endTime || '06:30 PM',
      durationHours: durationHours ? Number(durationHours) : 1.5,
      mode: mode || 'Online',
      meetingLinkOrVenue: meetingLinkOrVenue || 'Google Meet (meet.google.com/edu-supp-yrc)',
      topicsCovered: topicsCovered || '',
      homeworkAssigned: homeworkAssigned || '',
      status: 'Scheduled',
      verificationStatus: 'Pending',
    });

    await session.save();

    res.status(201).json({
      success: true,
      message: 'Tutoring session successfully scheduled!',
      session,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id/complete', protect, async (req, res) => {
  try {
    const { topicsCovered, homeworkAssigned, durationHours, tutorNotes, studentAttendance } = req.body;
    const session = await TutoringSession.findById(req.params.id);

    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });

    session.status = 'Completed';
    if (topicsCovered) session.topicsCovered = topicsCovered;
    if (homeworkAssigned) session.homeworkAssigned = homeworkAssigned;
    if (durationHours) session.durationHours = Number(durationHours);
    if (tutorNotes) session.tutorNotes = tutorNotes;
    if (studentAttendance) session.studentAttendance = studentAttendance;

    await session.save();

    const volunteer = await Volunteer.findById(session.volunteer);
    if (volunteer) {
      volunteer.totalSessionsLogged = (volunteer.totalSessionsLogged || 0) + 1;
      await volunteer.save();
    }

    res.json({
      success: true,
      message: 'Tutoring session marked as completed and submitted for verification!',
      session,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/:id/verify', protect, authorize('admin', 'ngo'), async (req, res) => {
  try {
    const { status, coordinatorFeedback } = req.body;
    const session = await TutoringSession.findById(req.params.id);

    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });

    session.verificationStatus = status || 'Verified';
    session.verifiedBy = req.user._id;
    session.verifiedAt = new Date();
    if (coordinatorFeedback) session.coordinatorFeedback = coordinatorFeedback;

    await session.save();

    if (session.verificationStatus === 'Verified') {
      const volunteer = await Volunteer.findById(session.volunteer);
      if (volunteer) {
        volunteer.verifiedHours = Number((volunteer.verifiedHours + (session.durationHours || 1.5)).toFixed(1));
        await volunteer.save();
      }
    }

    res.json({
      success: true,
      message: `Session verified successfully. Verified hours credited to volunteer.`,
      session,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
