const express = require('express');
const router = express.Router();
const VolunteerAssignment = require('../models/VolunteerAssignment');
const FoodDonation = require('../models/FoodDonation');
const FoodRequest = require('../models/FoodRequest');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// @route   GET /api/volunteers/assignments
// @desc    Get volunteer's assignments
// @access  Private (Volunteer only)
router.get('/assignments', protect, authorize('volunteer'), async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = { volunteer: req.user._id };
    if (status === 'active') {
      query.$or = [
        { pickupStatus: { $ne: 'collected' } },
        { deliveryStatus: { $ne: 'delivered' } },
      ];
    } else if (status === 'completed') {
      query.deliveryStatus = 'delivered';
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const assignments = await VolunteerAssignment.find(query)
      .populate({
        path: 'donation',
        populate: {
          path: 'donor',
          select: 'name phone address city organizationName',
        },
      })
      .populate({
        path: 'request',
        populate: {
          path: 'requester',
          select: 'name phone address city organizationName',
        },
      })
      .populate('assignedBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await VolunteerAssignment.countDocuments(query);

    res.json({
      success: true,
      count: assignments.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      assignments,
    });
  } catch (error) {
    console.error('Get assignments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching assignments',
    });
  }
});

// @route   POST /api/volunteers/assign
// @desc    Assign volunteer to a request (admin only)
// @access  Private (Admin only)
router.post('/assign', protect, authorize('admin'), async (req, res) => {
  try {
    const { volunteerId, donationId, requestId } = req.body;

    if (!volunteerId || !donationId || !requestId) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer ID, Donation ID, and Request ID are required',
      });
    }

    // Validate volunteer
    const volunteer = await User.findById(volunteerId);
    if (!volunteer || volunteer.role !== 'volunteer') {
      return res.status(400).json({
        success: false,
        message: 'Invalid volunteer',
      });
    }

    if (!volunteer.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer account is not active',
      });
    }

    // Validate donation
    const donation = await FoodDonation.findById(donationId);
    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    // Validate request
    const request = await FoodRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    if (request.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Only approved requests can be assigned to volunteers',
      });
    }

    // Check if already assigned
    const existingAssignment = await VolunteerAssignment.findOne({
      donation: donationId,
      request: requestId,
    });

    if (existingAssignment) {
      return res.status(400).json({
        success: false,
        message: 'This request is already assigned to a volunteer',
      });
    }

    // Create assignment
    const assignment = await VolunteerAssignment.create({
      volunteer: volunteerId,
      donation: donationId,
      request: requestId,
      assignedBy: req.user._id,
    });

    // Update donation status to 'assigned'
    donation.status = 'assigned';
    await donation.save();

    await assignment.populate('volunteer', 'name email phone');
    await assignment.populate('donation');
    await assignment.populate({
      path: 'request',
      populate: { path: 'requester', select: 'name email organizationName' },
    });
    await assignment.populate('assignedBy', 'name');

    res.status(201).json({
      success: true,
      message: 'Volunteer assigned successfully',
      assignment,
    });
  } catch (error) {
    console.error('Assign volunteer error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while assigning volunteer',
    });
  }
});

// @route   PUT /api/volunteers/:id/pickup-status
// @desc    Update pickup status (volunteer only)
// @access  Private (Volunteer only)
router.put('/:id/pickup-status', protect, authorize('volunteer'), async (req, res) => {
  try {
    const assignment = await VolunteerAssignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found',
      });
    }

    // Check ownership
    if (assignment.volunteer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this assignment',
      });
    }

    const { pickupStatus } = req.body;
    if (!['pending', 'en_route', 'collected'].includes(pickupStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid pickup status',
      });
    }

    assignment.pickupStatus = pickupStatus;

    if (pickupStatus === 'collected') {
      assignment.pickupTime = new Date();
      // Update donation status
      await FoodDonation.findByIdAndUpdate(assignment.donation, {
        status: 'collected',
      });
    }

    await assignment.save();

    await assignment.populate('volunteer', 'name email phone');
    await assignment.populate('donation');

    res.json({
      success: true,
      message: `Pickup status updated to ${pickupStatus}`,
      assignment,
    });
  } catch (error) {
    console.error('Update pickup status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating pickup status',
    });
  }
});

// @route   PUT /api/volunteers/:id/delivery-status
// @desc    Update delivery status (volunteer only, with proof image upload)
// @access  Private (Volunteer only)
router.put(
  '/:id/delivery-status',
  protect,
  authorize('volunteer'),
  upload.single('deliveryProofImage'),
  async (req, res) => {
    try {
      const assignment = await VolunteerAssignment.findById(req.params.id);

      if (!assignment) {
        return res.status(404).json({
          success: false,
          message: 'Assignment not found',
        });
      }

      // Check ownership
      if (assignment.volunteer.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this assignment',
        });
      }

      const { deliveryStatus } = req.body;
      if (!['pending', 'en_route', 'delivered'].includes(deliveryStatus)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid delivery status',
        });
      }

      assignment.deliveryStatus = deliveryStatus;

      if (req.file) {
        assignment.deliveryProofImage = `/uploads/${req.file.filename}`;
      }

      if (deliveryStatus === 'delivered') {
        assignment.deliveryTime = new Date();
        // Update donation status
        await FoodDonation.findByIdAndUpdate(assignment.donation, {
          status: 'delivered',
        });
      }

      if (req.body.volunteerNotes) {
        assignment.volunteerNotes = req.body.volunteerNotes;
      }

      await assignment.save();

      await assignment.populate('volunteer', 'name email phone');
      await assignment.populate('donation');

      res.json({
        success: true,
        message: `Delivery status updated to ${deliveryStatus}`,
        assignment,
      });
    } catch (error) {
      console.error('Update delivery status error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while updating delivery status',
      });
    }
  }
);

// @route   PUT /api/volunteers/:id/log-hours
// @desc    Log volunteer hours
// @access  Private (Volunteer or Admin)
router.put('/:id/log-hours', protect, authorize('volunteer', 'admin'), async (req, res) => {
  try {
    const assignment = await VolunteerAssignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found',
      });
    }

    // If volunteer, check ownership
    if (
      req.user.role === 'volunteer' &&
      assignment.volunteer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to log hours for this assignment',
      });
    }

    const { hoursLogged } = req.body;
    if (hoursLogged === undefined || hoursLogged < 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid hours value is required',
      });
    }

    assignment.hoursLogged = hoursLogged;
    await assignment.save();

    res.json({
      success: true,
      message: 'Hours logged successfully',
      assignment,
    });
  } catch (error) {
    console.error('Log hours error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while logging hours',
    });
  }
});

// @route   GET /api/volunteers/available
// @desc    Get available volunteers (admin only)
// @access  Private (Admin only)
router.get('/available', protect, authorize('admin'), async (req, res) => {
  try {
    const volunteers = await User.find({
      role: 'volunteer',
      isActive: true,
    }).select('name email phone city address');

    // Get active assignment count per volunteer
    const activeCounts = await VolunteerAssignment.aggregate([
      {
        $match: {
          deliveryStatus: { $ne: 'delivered' },
        },
      },
      {
        $group: {
          _id: '$volunteer',
          activeAssignments: { $sum: 1 },
        },
      },
    ]);

    const activeCountMap = {};
    activeCounts.forEach((ac) => {
      activeCountMap[ac._id.toString()] = ac.activeAssignments;
    });

    const volunteersWithCounts = volunteers.map((v) => ({
      ...v.toObject(),
      activeAssignments: activeCountMap[v._id.toString()] || 0,
    }));

    res.json({
      success: true,
      count: volunteers.length,
      volunteers: volunteersWithCounts,
    });
  } catch (error) {
    console.error('Get available volunteers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching available volunteers',
    });
  }
});

// @route   GET /api/volunteers/stats
// @desc    Get volunteer statistics
// @access  Private (Volunteer or Admin)
router.get('/stats', protect, authorize('volunteer', 'admin'), async (req, res) => {
  try {
    const query = req.user.role === 'volunteer' ? { volunteer: req.user._id } : {};

    const [totalAssignments, completedDeliveries, totalHours, pendingAssignments] =
      await Promise.all([
        VolunteerAssignment.countDocuments(query),
        VolunteerAssignment.countDocuments({ ...query, deliveryStatus: 'delivered' }),
        VolunteerAssignment.aggregate([
          { $match: query },
          { $group: { _id: null, totalHours: { $sum: '$hoursLogged' } } },
        ]),
        VolunteerAssignment.countDocuments({
          ...query,
          deliveryStatus: { $ne: 'delivered' },
        }),
      ]);

    res.json({
      success: true,
      stats: {
        totalAssignments,
        completedDeliveries,
        pendingAssignments,
        totalHoursLogged: totalHours.length > 0 ? totalHours[0].totalHours : 0,
      },
    });
  } catch (error) {
    console.error('Get volunteer stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching volunteer stats',
    });
  }
});

module.exports = router;
