const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/complaints
// @desc    File complaint (any authenticated user)
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { reportedUser, donation, type, subject, description } = req.body;

    if (!type || !subject || !description) {
      return res.status(400).json({
        success: false,
        message: 'Type, subject, and description are required',
      });
    }

    const complaint = await Complaint.create({
      reporter: req.user._id,
      reportedUser,
      donation,
      type,
      subject,
      description,
    });

    await complaint.populate('reporter', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Complaint filed successfully',
      complaint,
    });
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while filing complaint',
    });
  }
});

// @route   GET /api/complaints
// @desc    Get all complaints (admin only)
// @access  Private (Admin only)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) query.status = status;
    if (type) query.type = type;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const complaints = await Complaint.find(query)
      .populate('reporter', 'name email role')
      .populate('reportedUser', 'name email role')
      .populate('donation', 'foodName status')
      .populate('resolvedBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Complaint.countDocuments(query);

    res.json({
      success: true,
      count: complaints.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      complaints,
    });
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching complaints',
    });
  }
});

// @route   GET /api/complaints/my
// @desc    Get user's complaints
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const complaints = await Complaint.find({ reporter: req.user._id })
      .populate('reportedUser', 'name email role')
      .populate('donation', 'foodName status')
      .populate('resolvedBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Complaint.countDocuments({ reporter: req.user._id });

    res.json({
      success: true,
      count: complaints.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      complaints,
    });
  } catch (error) {
    console.error('Get my complaints error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching your complaints',
    });
  }
});

// @route   PUT /api/complaints/:id/resolve
// @desc    Resolve complaint (admin only)
// @access  Private (Admin only)
router.put('/:id/resolve', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, resolution } = req.body;

    if (!status || !['investigating', 'resolved', 'dismissed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Valid status is required (investigating, resolved, or dismissed)',
      });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    complaint.status = status;
    if (resolution) {
      complaint.resolution = resolution;
    }

    if (status === 'resolved' || status === 'dismissed') {
      complaint.resolvedBy = req.user._id;
      complaint.resolvedAt = new Date();
    }

    await complaint.save();

    await complaint.populate('reporter', 'name email role');
    await complaint.populate('reportedUser', 'name email role');
    await complaint.populate('resolvedBy', 'name');

    res.json({
      success: true,
      message: `Complaint ${status} successfully`,
      complaint,
    });
  } catch (error) {
    console.error('Resolve complaint error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while resolving complaint',
    });
  }
});

module.exports = router;
