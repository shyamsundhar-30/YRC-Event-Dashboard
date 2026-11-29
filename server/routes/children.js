const express = require('express');
const router = express.Router();
const Child = require('../models/Child');
const Organization = require('../models/Organization');
const TutorAssignment = require('../models/TutorAssignment');
const TutoringSession = require('../models/TutoringSession');
const StudentProgress = require('../models/StudentProgress');
const AssignmentSubmission = require('../models/AssignmentSubmission');
const { protect } = require('../middleware/auth');

const generateChildCode = async () => {
  const count = await Child.countDocuments();
  return `CHD-${String(count + 101).padStart(3, '0')}`;
};

router.post('/register', protect, async (req, res) => {
  try {
    const {
      fullName,
      aliasName,
      grade,
      age,
      parentName,
      parentPhone,
      parentConsentGiven,
      subjectsNeedingSupport,
      learningDifficulties,
      preferredMode,
      location,
      preferredSchedule,
      notes,
    } = req.body;

    if (!parentConsentGiven) {
      return res.status(400).json({
        success: false,
        message: 'Parent/Guardian consent is mandatory to register a child.',
      });
    }

    let organizationId = null;
    let parentUserId = null;

    if (req.user.role === 'ngo') {
      const org = await Organization.findOne({ user: req.user._id });
      if (org) organizationId = org._id;
    } else if (req.user.role === 'parent') {
      parentUserId = req.user._id;
    }

    const childCode = await generateChildCode();

    const child = new Child({
      childCode,
      fullName,
      aliasName: aliasName || `Student ${childCode}`,
      grade: grade || 'Grade 7',
      age: age || 12,
      organization: organizationId,
      parentUser: parentUserId,
      parentName,
      parentPhone,
      parentConsentGiven: true,
      consentDate: new Date(),
      subjectsNeedingSupport: Array.isArray(subjectsNeedingSupport) ? subjectsNeedingSupport : ['Mathematics', 'Science'],
      learningDifficulties: learningDifficulties || 'Needs conceptual clarity and step-by-step guidance',
      preferredMode: preferredMode || 'Online',
      location: location || 'Tamil Nadu',
      preferredSchedule: preferredSchedule || 'Weekdays 5:00 PM',
      status: 'Pending Request',
      notes: notes || '',
    });

    await child.save();

    res.status(201).json({
      success: true,
      message: `Child registered with privacy-safe ID ${childCode}. Consent recorded.`,
      child,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/my-child', protect, async (req, res) => {
  try {
    let child = null;
    if (req.user.role === 'parent') {
      child = await Child.findOne({ parentUser: req.user._id });
    }
    if (!child) {
      child = await Child.findOne().populate('organization', 'organizationName contactPerson city');
    }

    if (!child) {
      return res.status(404).json({ success: false, message: 'No student record found.' });
    }

    const assignment = await TutorAssignment.findOne({ child: child._id, status: 'Active' })
      .populate('volunteer', 'collegeName department subjects preferredMode')
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name email phone avatar' },
      });

    const sessions = await TutoringSession.find({ child: child._id })
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name' },
      })
      .sort({ sessionDate: 1 });

    const upcomingSessions = sessions.filter(
      (s) => s.status === 'Scheduled' && new Date(s.sessionDate) >= new Date()
    );

    const progressList = await StudentProgress.find({ child: child._id }).sort({ createdAt: -1 });
    const homework = await AssignmentSubmission.find({ child: child._id }).sort({ dueDate: -1 });

    res.json({
      success: true,
      child: {
        _id: child._id,
        childCode: child.childCode,
        fullName: child.fullName,
        grade: child.grade,
        subjectsNeedingSupport: child.subjectsNeedingSupport,
        preferredMode: child.preferredMode,
        location: child.location,
        parentName: child.parentName,
        status: child.status,
      },
      assignment,
      upcomingSessions,
      pastSessions: sessions.filter((s) => s.status === 'Completed'),
      progress: progressList,
      assignments: homework,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/safe-list', protect, async (req, res) => {
  try {
    const children = await Child.find().populate('organization', 'organizationName city');
    const safeData = children.map((c) => ({
      _id: c._id,
      childCode: c.childCode,
      aliasName: c.aliasName || `Student ${c.childCode}`,
      grade: c.grade,
      subjectsNeedingSupport: c.subjectsNeedingSupport,
      learningDifficulties: c.learningDifficulties,
      preferredMode: c.preferredMode,
      location: c.location,
      preferredSchedule: c.preferredSchedule,
      status: c.status,
      organizationName: c.organization ? c.organization.organizationName : 'YRC Partner Center',
      city: c.organization ? c.organization.city : 'Chennai',
    }));

    res.json({
      success: true,
      children: safeData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
