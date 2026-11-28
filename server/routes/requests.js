const express = require('express');
const router = express.Router();
const FoodRequest = require('../models/FoodRequest');
const FoodDonation = require('../models/FoodDonation');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/requests
// @desc    Create food request (NGO only)
// @access  Private (NGO only)
router.post('/', protect, authorize('ngo'), async (req, res) => {
  try {
    const { donationId, requestMessage, requestedQuantity, beneficiariesCount } = req.body;

    if (!donationId) {
      return res.status(400).json({
        success: false,
        message: 'Donation ID is required',
      });
    }

    // Check if donation exists and is available
    const donation = await FoodDonation.findById(donationId);
    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    if (donation.status !== 'available' && donation.status !== 'requested') {
      return res.status(400).json({
        success: false,
        message: 'This donation is no longer available for requests',
      });
    }

    // Check if donation is expired
    if (donation.expiryTime < new Date()) {
      donation.status = 'expired';
      await donation.save();
      return res.status(400).json({
        success: false,
        message: 'This donation has expired',
      });
    }

    // Check if NGO already has a pending request for this donation
    const existingRequest = await FoodRequest.findOne({
      donation: donationId,
      requester: req.user._id,
      status: 'pending',
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message: 'You already have a pending request for this donation',
      });
    }

    const foodRequest = await FoodRequest.create({
      donation: donationId,
      requester: req.user._id,
      requestMessage,
      requestedQuantity: requestedQuantity || donation.quantity,
      beneficiariesCount: beneficiariesCount || donation.servings,
    });

    // Update donation status to 'requested'
    if (donation.status === 'available') {
      donation.status = 'requested';
      await donation.save();
    }

    await foodRequest.populate('requester', 'name email organizationName');
    await foodRequest.populate('donation');

    res.status(201).json({
      success: true,
      message: 'Food request created successfully',
      request: foodRequest,
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating request',
    });
  }
});

// @route   GET /api/requests/my
// @desc    Get NGO's requests
// @access  Private (NGO only)
router.get('/my', protect, authorize('ngo'), async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = { requester: req.user._id };
    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const requests = await FoodRequest.find(query)
      .populate({
        path: 'donation',
        populate: {
          path: 'donor',
          select: 'name email organizationName phone city',
        },
      })
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FoodRequest.countDocuments(query);

    res.json({
      success: true,
      count: requests.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      requests,
    });
  } catch (error) {
    console.error('Get my requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching your requests',
    });
  }
});

// @route   GET /api/requests/pending
// @desc    Get all pending requests (admin only)
// @access  Private (Admin only)
router.get('/pending', protect, authorize('admin'), async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const requests = await FoodRequest.find({ status: 'pending' })
      .populate({
        path: 'donation',
        populate: {
          path: 'donor',
          select: 'name email organizationName phone city',
        },
      })
      .populate('requester', 'name email organizationName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FoodRequest.countDocuments({ status: 'pending' });

    res.json({
      success: true,
      count: requests.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      requests,
    });
  } catch (error) {
    console.error('Get pending requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching pending requests',
    });
  }
});

// @route   GET /api/requests/donation/:donationId
// @desc    Get requests for a donation (donor only)
// @access  Private (Donor only)
router.get('/donation/:donationId', protect, authorize('donor', 'admin'), async (req, res) => {
  try {
    const donation = await FoodDonation.findById(req.params.donationId);
    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    // If donor, check ownership
    if (req.user.role === 'donor' && donation.donor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view requests for this donation',
      });
    }

    const requests = await FoodRequest.find({ donation: req.params.donationId })
      .populate('requester', 'name email organizationName phone city address')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    console.error('Get donation requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching donation requests',
    });
  }
});

// @route   PUT /api/requests/:id/approve
// @desc    Approve request (donor or admin)
// @access  Private (Donor or Admin)
router.put('/:id/approve', protect, authorize('donor', 'admin'), async (req, res) => {
  try {
    const request = await FoodRequest.findById(req.params.id).populate('donation');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Only pending requests can be approved',
      });
    }

    // If donor, check ownership of donation
    if (
      req.user.role === 'donor' &&
      request.donation.donor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to approve this request',
      });
    }

    // Approve request
    request.status = 'approved';
    request.approvedBy = req.user._id;
    request.approvedAt = new Date();
    await request.save();

    // Update donation status to approved
    await FoodDonation.findByIdAndUpdate(request.donation._id, {
      status: 'approved',
    });

    // Reject other pending requests for the same donation
    await FoodRequest.updateMany(
      {
        donation: request.donation._id,
        _id: { $ne: request._id },
        status: 'pending',
      },
      {
        status: 'rejected',
        rejectionReason: 'Another request for this donation was approved',
      }
    );

    await request.populate('requester', 'name email organizationName');
    await request.populate('approvedBy', 'name');

    res.json({
      success: true,
      message: 'Request approved successfully',
      request,
    });
  } catch (error) {
    console.error('Approve request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while approving request',
    });
  }
});

// @route   PUT /api/requests/:id/reject
// @desc    Reject request with reason (donor or admin)
// @access  Private (Donor or Admin)
router.put('/:id/reject', protect, authorize('donor', 'admin'), async (req, res) => {
  try {
    const request = await FoodRequest.findById(req.params.id).populate('donation');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Request not found',
      });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Only pending requests can be rejected',
      });
    }

    // If donor, check ownership of donation
    if (
      req.user.role === 'donor' &&
      request.donation.donor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to reject this request',
      });
    }

    request.status = 'rejected';
    request.rejectionReason = req.body.rejectionReason || 'Request rejected';
    await request.save();

    // Check if there are no more pending requests; if so, set donation back to available
    const pendingCount = await FoodRequest.countDocuments({
      donation: request.donation._id,
      status: 'pending',
    });

    if (pendingCount === 0) {
      await FoodDonation.findByIdAndUpdate(request.donation._id, {
        status: 'available',
      });
    }

    await request.populate('requester', 'name email organizationName');

    res.json({
      success: true,
      message: 'Request rejected',
      request,
    });
  } catch (error) {
    console.error('Reject request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while rejecting request',
    });
  }
});

module.exports = router;
