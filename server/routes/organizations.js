const express = require('express');
const router = express.Router();
const Organization = require('../models/Organization');
const Child = require('../models/Child');
const TutorRequest = require('../models/TutorRequest');
const TutorAssignment = require('../models/TutorAssignment');
const TutoringSession = require('../models/TutoringSession');
const { protect, authorize } = require('../middleware/auth');

router.get('/my-stats', protect, authorize('ngo'), async (req, res) => {
  try {
    const org = await Organization.findOne({ user: req.user._id });
    if (!org) {
      return res.status(404).json({ success: false, message: 'Organization profile not found' });
    }

    const children = await Child.find({ organization: org._id });
    const requests = await TutorRequest.find({ organization: org._id })
      .populate('child', 'childCode grade subjectsNeedingSupport')
      .populate('assignedVolunteer');
    const assignments = await TutorAssignment.find({ organization: org._id })
      .populate('volunteer', 'collegeName subjects preferredMode')
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name email phone' },
      })
      .populate('child', 'childCode grade subjectsNeedingSupport');

    const sessions = await TutoringSession.find({ organization: org._id })
      .populate('child', 'childCode grade')
      .populate({
        path: 'volunteer',
        populate: { path: 'user', select: 'name' },
      })
      .sort({ sessionDate: -1 });

    const totalChildren = children.length;
    const activeAssignments = assignments.filter((a) => a.status === 'Active').length;
    const pendingRequests = requests.filter((r) => r.status === 'Pending Review').length;
    const completedSessions = sessions.filter((s) => s.status === 'Completed').length;

    res.json({
      success: true,
      organization: org,
      stats: {
        totalChildren,
        activeAssignments,
        pendingRequests,
        completedSessions,
      },
      children,
      requests,
      assignments,
      recentSessions: sessions.slice(0, 10),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.put('/profile', protect, authorize('ngo'), async (req, res) => {
  try {
    const org = await Organization.findOne({ user: req.user._id });
    if (!org) return res.status(404).json({ success: false, message: 'Organization not found' });

    const { organizationName, organizationType, contactPerson, contactPhone, address, city, state, description } = req.body;
    if (organizationName) org.organizationName = organizationName;
    if (organizationType) org.organizationType = organizationType;
    if (contactPerson) org.contactPerson = contactPerson;
    if (contactPhone) org.contactPhone = contactPhone;
    if (address) org.address = address;
    if (city) org.city = city;
    if (state) org.state = state;
    if (description) org.description = description;

    await org.save();
    res.json({ success: true, message: 'Organization updated successfully', organization: org });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/all', protect, authorize('admin'), async (req, res) => {
  try {
    const orgs = await Organization.find().populate('user', 'name email phone');
    res.json({ success: true, count: orgs.length, organizations: orgs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
