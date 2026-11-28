const express = require('express');
const router = express.Router();
const DeliveryRecord = require('../models/DeliveryRecord');
const FoodDonation = require('../models/FoodDonation');
const FoodRequest = require('../models/FoodRequest');
const VolunteerAssignment = require('../models/VolunteerAssignment');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/delivery/confirm
// @desc    NGO confirms delivery receipt
// @access  Private (NGO only)
router.post('/confirm', protect, authorize('ngo'), async (req, res) => {
  try {
    const { donationId, requestId, assignmentId, feedback, rating } = req.body;

    if (!donationId || !requestId) {
      return res.status(400).json({
        success: false,
        message: 'Donation ID and Request ID are required',
      });
    }

    // Validate donation
    const donation = await FoodDonation.findById(donationId).populate('donor');
    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    // Validate request
    const request = await FoodRequest.findById(requestId).populate('requester');
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    // Verify the NGO is the requester
    if (request.requester._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to confirm this delivery',
      });
    }

    // Check if already confirmed
    const existingRecord = await DeliveryRecord.findOne({
      donation: donationId,
      request: requestId,
      deliveryConfirmedByNGO: true,
    });

    if (existingRecord) {
      return res.status(400).json({
        success: false,
        message: 'Delivery already confirmed',
      });
    }

    // Get assignment if exists
    let assignment = null;
    let volunteerId = null;
    if (assignmentId) {
      assignment = await VolunteerAssignment.findById(assignmentId);
      if (assignment) {
        volunteerId = assignment.volunteer;
      }
    } else {
      // Try to find assignment by donation and request
      assignment = await VolunteerAssignment.findOne({
        donation: donationId,
        request: requestId,
      });
      if (assignment) {
        volunteerId = assignment.volunteer;
      }
    }

    // Create delivery record
    const deliveryRecord = await DeliveryRecord.create({
      donation: donationId,
      request: requestId,
      assignment: assignment ? assignment._id : undefined,
      donor: donation.donor._id,
      receiver: req.user._id,
      volunteer: volunteerId,
      foodName: donation.foodName,
      category: donation.category,
      quantity: donation.quantity,
      quantityUnit: donation.quantityUnit,
      servings: donation.servings,
      pickupAddress: donation.pickupAddress,
      deliveryAddress: req.user.address || request.requester.address || 'N/A',
      deliveryConfirmedByNGO: true,
      confirmedAt: new Date(),
      feedback,
      rating,
    });

    // Update donation status to 'completed'
    donation.status = 'completed';
    await donation.save();

    await deliveryRecord.populate('donor', 'name email organizationName');
    await deliveryRecord.populate('receiver', 'name email organizationName');
    if (volunteerId) {
      await deliveryRecord.populate('volunteer', 'name email');
    }

    res.status(201).json({
      success: true,
      message: 'Delivery confirmed successfully',
      deliveryRecord,
    });
  } catch (error) {
    console.error('Confirm delivery error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while confirming delivery',
    });
  }
});

// @route   GET /api/delivery/history
// @desc    Get delivery history for current user
// @access  Private
router.get('/history', protect, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    let query = {};
    if (req.user.role === 'donor') {
      query.donor = req.user._id;
    } else if (req.user.role === 'ngo') {
      query.receiver = req.user._id;
    } else if (req.user.role === 'volunteer') {
      query.volunteer = req.user._id;
    }
    // Admin can see all

    const records = await DeliveryRecord.find(query)
      .populate('donor', 'name email organizationName')
      .populate('receiver', 'name email organizationName')
      .populate('volunteer', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await DeliveryRecord.countDocuments(query);

    res.json({
      success: true,
      count: records.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      records,
    });
  } catch (error) {
    console.error('Get delivery history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching delivery history',
    });
  }
});

// @route   GET /api/delivery/:id
// @desc    Get delivery record details
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const record = await DeliveryRecord.findById(req.params.id)
      .populate('donor', 'name email organizationName phone address city')
      .populate('receiver', 'name email organizationName phone address city')
      .populate('volunteer', 'name email phone')
      .populate('donation')
      .populate('request')
      .populate('assignment');

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Delivery record not found',
      });
    }

    // Check authorization (only related users or admin can view)
    const userId = req.user._id.toString();
    if (
      req.user.role !== 'admin' &&
      record.donor._id.toString() !== userId &&
      record.receiver._id.toString() !== userId &&
      (record.volunteer && record.volunteer._id.toString() !== userId)
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this delivery record',
      });
    }

    res.json({
      success: true,
      record,
    });
  } catch (error) {
    console.error('Get delivery record error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching delivery record',
    });
  }
});

// @route   GET /api/delivery/tracking/:donationId
// @desc    Get full tracking info for a donation
// @access  Private
router.get('/tracking/:donationId', protect, async (req, res) => {
  try {
    const donation = await FoodDonation.findById(req.params.donationId)
      .populate('donor', 'name email organizationName phone address city');

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    const requests = await FoodRequest.find({ donation: donation._id })
      .populate('requester', 'name email organizationName')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 });

    const assignments = await VolunteerAssignment.find({ donation: donation._id })
      .populate('volunteer', 'name email phone')
      .populate('assignedBy', 'name');

    const deliveryRecords = await DeliveryRecord.find({ donation: donation._id })
      .populate('donor', 'name email organizationName')
      .populate('receiver', 'name email organizationName')
      .populate('volunteer', 'name email');

    // Build timeline
    const timeline = [];

    timeline.push({
      event: 'Donation Created',
      timestamp: donation.createdAt,
      details: `${donation.foodName} - ${donation.quantity} ${donation.quantityUnit}`,
    });

    for (const req of requests) {
      timeline.push({
        event: `Request ${req.status}`,
        timestamp: req.createdAt,
        details: `Requested by ${req.requester.organizationName || req.requester.name}`,
      });
      if (req.approvedAt) {
        timeline.push({
          event: 'Request Approved',
          timestamp: req.approvedAt,
          details: `Approved by ${req.approvedBy ? req.approvedBy.name : 'Unknown'}`,
        });
      }
    }

    for (const assignment of assignments) {
      timeline.push({
        event: 'Volunteer Assigned',
        timestamp: assignment.createdAt,
        details: `Assigned to ${assignment.volunteer.name}`,
      });
      if (assignment.pickupTime) {
        timeline.push({
          event: 'Food Collected',
          timestamp: assignment.pickupTime,
          details: `Collected by ${assignment.volunteer.name}`,
        });
      }
      if (assignment.deliveryTime) {
        timeline.push({
          event: 'Food Delivered',
          timestamp: assignment.deliveryTime,
          details: `Delivered by ${assignment.volunteer.name}`,
        });
      }
    }

    for (const record of deliveryRecords) {
      if (record.confirmedAt) {
        timeline.push({
          event: 'Delivery Confirmed',
          timestamp: record.confirmedAt,
          details: `Confirmed by ${record.receiver.organizationName || record.receiver.name}`,
        });
      }
    }

    // Sort timeline by timestamp
    timeline.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    res.json({
      success: true,
      donation,
      requests,
      assignments,
      deliveryRecords,
      timeline,
    });
  } catch (error) {
    console.error('Get tracking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching tracking info',
    });
  }
});

module.exports = router;
