const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const FoodDonation = require('../models/FoodDonation');
const FoodRequest = require('../models/FoodRequest');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Helper: mark expired donations
const markExpiredDonations = async () => {
  await FoodDonation.updateMany(
    {
      expiryTime: { $lt: new Date() },
      status: { $nin: ['completed', 'cancelled', 'delivered', 'expired'] },
    },
    { $set: { status: 'expired' } }
  );
};

// @route   POST /api/donations
// @desc    Create a new food donation
// @access  Private (Donor only)
router.post(
  '/',
  protect,
  authorize('donor'),
  upload.single('foodImage'),
  [
    body('foodName').trim().notEmpty().withMessage('Food name is required'),
    body('category')
      .isIn(['Cooked Food', 'Packaged Food', 'Fruits', 'Vegetables', 'Bakery Items'])
      .withMessage('Invalid category'),
    body('quantity').isNumeric().withMessage('Quantity must be a number'),
    body('quantityUnit')
      .isIn(['kg', 'items', 'plates', 'packets'])
      .withMessage('Invalid quantity unit'),
    body('servings').isNumeric().withMessage('Servings must be a number'),
    body('pickupAddress').trim().notEmpty().withMessage('Pickup address is required'),
    body('pickupCity').trim().notEmpty().withMessage('Pickup city is required'),
    body('pickupState').trim().notEmpty().withMessage('Pickup state is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: errors.array()[0].msg,
          errors: errors.array(),
        });
      }

      const donationData = {
        donor: req.user._id,
        foodName: req.body.foodName,
        category: req.body.category,
        quantity: req.body.quantity,
        quantityUnit: req.body.quantityUnit,
        servings: req.body.servings,
        preparationTime: req.body.preparationTime,
        expiryTime: req.body.expiryTime,
        pickupAddress: req.body.pickupAddress,
        pickupCity: req.body.pickupCity,
        pickupState: req.body.pickupState,
        pickupLat: req.body.pickupLat,
        pickupLng: req.body.pickupLng,
        specialInstructions: req.body.specialInstructions,
        safetyDeclaration: req.body.safetyDeclaration === 'true' || req.body.safetyDeclaration === true,
        status: 'available',
      };

      if (req.file) {
        donationData.foodImage = `/uploads/${req.file.filename}`;
      }

      const donation = await FoodDonation.create(donationData);
      await donation.populate('donor', 'name email organizationName organizationType phone');

      res.status(201).json({
        success: true,
        message: 'Food donation created successfully',
        donation,
      });
    } catch (error) {
      console.error('Create donation error:', error);
      res.status(500).json({
        success: false,
        message: 'Server error while creating donation',
      });
    }
  }
);

// @route   GET /api/donations
// @desc    Get all available donations (with query filters)
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Auto-mark expired donations
    await markExpiredDonations();

    const { category, city, search, sort, status, page = 1, limit = 20 } = req.query;

    const query = {};

    // Default to available if no status filter
    if (status) {
      query.status = status;
    } else {
      query.status = 'available';
    }

    if (category) {
      query.category = category;
    }

    if (city) {
      query.pickupCity = { $regex: city, $options: 'i' };
    }

    if (search) {
      query.$or = [
        { foodName: { $regex: search, $options: 'i' } },
        { pickupCity: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    // Sort options
    let sortOption = { createdAt: -1 };
    if (sort === 'expiry') {
      sortOption = { expiryTime: 1 };
    } else if (sort === 'servings') {
      sortOption = { servings: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const donations = await FoodDonation.find(query)
      .populate('donor', 'name email organizationName organizationType phone city')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FoodDonation.countDocuments(query);

    res.json({
      success: true,
      count: donations.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      donations,
    });
  } catch (error) {
    console.error('Get donations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching donations',
    });
  }
});

// @route   GET /api/donations/stats/overview
// @desc    Get donation statistics
// @access  Public
router.get('/stats/overview', async (req, res) => {
  try {
    await markExpiredDonations();

    const [
      totalDonations,
      availableDonations,
      completedDonations,
      totalServings,
      categoryStats,
    ] = await Promise.all([
      FoodDonation.countDocuments(),
      FoodDonation.countDocuments({ status: 'available' }),
      FoodDonation.countDocuments({ status: 'completed' }),
      FoodDonation.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: null, totalServings: { $sum: '$servings' } } },
      ]),
      FoodDonation.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.json({
      success: true,
      stats: {
        totalDonations,
        availableDonations,
        completedDonations,
        totalServings: totalServings.length > 0 ? totalServings[0].totalServings : 0,
        categoryStats,
      },
    });
  } catch (error) {
    console.error('Get donation stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching donation stats',
    });
  }
});

// @route   GET /api/donations/my
// @desc    Get current donor's donations
// @access  Private (Donor only)
router.get('/my', protect, authorize('donor'), async (req, res) => {
  try {
    await markExpiredDonations();

    const { status, page = 1, limit = 20 } = req.query;

    const query = { donor: req.user._id };
    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const donations = await FoodDonation.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FoodDonation.countDocuments(query);

    // Get request counts for each donation
    const donationIds = donations.map((d) => d._id);
    const requestCounts = await FoodRequest.aggregate([
      { $match: { donation: { $in: donationIds } } },
      { $group: { _id: '$donation', count: { $sum: 1 } } },
    ]);
    const requestCountMap = {};
    requestCounts.forEach((rc) => {
      requestCountMap[rc._id.toString()] = rc.count;
    });

    const donationsWithCounts = donations.map((d) => ({
      ...d.toObject(),
      requestCount: requestCountMap[d._id.toString()] || 0,
    }));

    res.json({
      success: true,
      count: donations.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      donations: donationsWithCounts,
    });
  } catch (error) {
    console.error('Get my donations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching your donations',
    });
  }
});

// @route   GET /api/donations/:id
// @desc    Get single donation
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    await markExpiredDonations();

    const donation = await FoodDonation.findById(req.params.id).populate(
      'donor',
      'name email organizationName organizationType phone city address'
    );

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    // Get requests for this donation
    const requests = await FoodRequest.find({ donation: donation._id })
      .populate('requester', 'name email organizationName')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      donation,
      requests,
    });
  } catch (error) {
    console.error('Get donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching donation',
    });
  }
});

// @route   PUT /api/donations/:id
// @desc    Update donation (donor only, own donations)
// @access  Private (Donor only)
router.put('/:id', protect, authorize('donor'), upload.single('foodImage'), async (req, res) => {
  try {
    let donation = await FoodDonation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    // Check ownership
    if (donation.donor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this donation',
      });
    }

    // Only allow updates if donation is still available
    if (donation.status !== 'available' && donation.status !== 'requested') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update donation in current status',
      });
    }

    const allowedUpdates = [
      'foodName',
      'category',
      'quantity',
      'quantityUnit',
      'servings',
      'preparationTime',
      'expiryTime',
      'pickupAddress',
      'pickupCity',
      'pickupState',
      'pickupLat',
      'pickupLng',
      'specialInstructions',
      'safetyDeclaration',
    ];

    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (req.file) {
      updates.foodImage = `/uploads/${req.file.filename}`;
    }

    if (req.body.safetyDeclaration !== undefined) {
      updates.safetyDeclaration = req.body.safetyDeclaration === 'true' || req.body.safetyDeclaration === true;
    }

    donation = await FoodDonation.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate('donor', 'name email organizationName organizationType phone');

    res.json({
      success: true,
      message: 'Donation updated successfully',
      donation,
    });
  } catch (error) {
    console.error('Update donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating donation',
    });
  }
});

// @route   DELETE /api/donations/:id
// @desc    Delete/cancel donation (donor only)
// @access  Private (Donor only)
router.delete('/:id', protect, authorize('donor'), async (req, res) => {
  try {
    const donation = await FoodDonation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found',
      });
    }

    // Check ownership
    if (donation.donor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this donation',
      });
    }

    // If donation has been approved/assigned, just cancel it rather than delete
    if (['approved', 'assigned', 'collected'].includes(donation.status)) {
      donation.status = 'cancelled';
      await donation.save();

      // Cancel any pending requests
      await FoodRequest.updateMany(
        { donation: donation._id, status: 'pending' },
        { status: 'cancelled' }
      );

      return res.json({
        success: true,
        message: 'Donation cancelled successfully',
      });
    }

    // Cancel pending requests
    await FoodRequest.updateMany(
      { donation: donation._id, status: 'pending' },
      { status: 'cancelled' }
    );

    // Delete if still available
    await FoodDonation.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Donation deleted successfully',
    });
  } catch (error) {
    console.error('Delete donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting donation',
    });
  }
});

module.exports = router;
