const express = require('express');
const router = express.Router();
const User = require('../models/User');
const NGOProfile = require('../models/NGOProfile');
const FoodDonation = require('../models/FoodDonation');
const FoodRequest = require('../models/FoodRequest');
const VolunteerAssignment = require('../models/VolunteerAssignment');
const DeliveryRecord = require('../models/DeliveryRecord');
const Complaint = require('../models/Complaint');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/admin/users
// @desc    Get all users with filters
// @access  Private (Admin only)
router.get('/users', protect, authorize('admin'), async (req, res) => {
  try {
    const { role, search, isActive, isVerified, page = 1, limit = 20 } = req.query;

    const query = {};

    if (role) {
      query.role = role;
    }

    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    if (isVerified !== undefined) {
      query.isVerified = isVerified === 'true';
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { organizationName: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      count: users.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      users,
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching users',
    });
  }
});

// @route   PUT /api/admin/users/:id/verify
// @desc    Verify/reject NGO
// @access  Private (Admin only)
router.put('/users/:id/verify', protect, authorize('admin'), async (req, res) => {
  try {
    const { verificationStatus } = req.body; // 'verified' or 'rejected'

    if (!['verified', 'rejected'].includes(verificationStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid verification status. Must be "verified" or "rejected"',
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (user.role !== 'ngo') {
      return res.status(400).json({
        success: false,
        message: 'Only NGO accounts can be verified',
      });
    }

    user.isVerified = verificationStatus === 'verified';
    await user.save();

    // Update NGO profile
    await NGOProfile.findOneAndUpdate(
      { user: user._id },
      {
        verificationStatus,
        verifiedBy: req.user._id,
        verifiedAt: new Date(),
      },
      { upsert: true }
    );

    res.json({
      success: true,
      message: `NGO ${verificationStatus === 'verified' ? 'verified' : 'rejected'} successfully`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        organizationName: user.organizationName,
      },
    });
  } catch (error) {
    console.error('Verify NGO error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while verifying NGO',
    });
  }
});

// @route   PUT /api/admin/users/:id/status
// @desc    Activate/deactivate user
// @access  Private (Admin only)
router.put('/users/:id/status', protect, authorize('admin'), async (req, res) => {
  try {
    const { isActive } = req.body;

    if (isActive === undefined) {
      return res.status(400).json({
        success: false,
        message: 'isActive field is required',
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Prevent admin from deactivating themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot deactivate your own account',
      });
    }

    user.isActive = isActive;
    await user.save();

    res.json({
      success: true,
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating user status',
    });
  }
});

// @route   GET /api/admin/stats
// @desc    Get complete platform statistics
// @access  Private (Admin only)
router.get('/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const [
      totalUsers,
      totalDonors,
      totalNGOs,
      totalVolunteers,
      verifiedNGOs,
      unverifiedNGOs,
      activeUsers,
      totalDonations,
      availableDonations,
      completedDonations,
      expiredDonations,
      cancelledDonations,
      pendingRequests,
      approvedRequests,
      totalRequests,
      totalDeliveries,
      confirmedDeliveries,
      totalAssignments,
      completedAssignments,
      openComplaints,
      totalComplaints,
      totalServingsDelivered,
      totalVolunteerHours,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'donor' }),
      User.countDocuments({ role: 'ngo' }),
      User.countDocuments({ role: 'volunteer' }),
      User.countDocuments({ role: 'ngo', isVerified: true }),
      User.countDocuments({ role: 'ngo', isVerified: false }),
      User.countDocuments({ isActive: true }),
      FoodDonation.countDocuments(),
      FoodDonation.countDocuments({ status: 'available' }),
      FoodDonation.countDocuments({ status: 'completed' }),
      FoodDonation.countDocuments({ status: 'expired' }),
      FoodDonation.countDocuments({ status: 'cancelled' }),
      FoodRequest.countDocuments({ status: 'pending' }),
      FoodRequest.countDocuments({ status: 'approved' }),
      FoodRequest.countDocuments(),
      DeliveryRecord.countDocuments(),
      DeliveryRecord.countDocuments({ deliveryConfirmedByNGO: true }),
      VolunteerAssignment.countDocuments(),
      VolunteerAssignment.countDocuments({ deliveryStatus: 'delivered' }),
      Complaint.countDocuments({ status: 'open' }),
      Complaint.countDocuments(),
      DeliveryRecord.aggregate([
        { $group: { _id: null, total: { $sum: '$servings' } } },
      ]),
      VolunteerAssignment.aggregate([
        { $group: { _id: null, total: { $sum: '$hoursLogged' } } },
      ]),
    ]);

    res.json({
      success: true,
      stats: {
        users: {
          total: totalUsers,
          donors: totalDonors,
          ngos: totalNGOs,
          volunteers: totalVolunteers,
          verifiedNGOs,
          unverifiedNGOs,
          activeUsers,
        },
        donations: {
          total: totalDonations,
          available: availableDonations,
          completed: completedDonations,
          expired: expiredDonations,
          cancelled: cancelledDonations,
        },
        requests: {
          total: totalRequests,
          pending: pendingRequests,
          approved: approvedRequests,
        },
        deliveries: {
          total: totalDeliveries,
          confirmed: confirmedDeliveries,
          totalServingsDelivered:
            totalServingsDelivered.length > 0 ? totalServingsDelivered[0].total : 0,
        },
        volunteers: {
          totalAssignments,
          completedAssignments,
          totalHoursLogged:
            totalVolunteerHours.length > 0 ? totalVolunteerHours[0].total : 0,
        },
        complaints: {
          total: totalComplaints,
          open: openComplaints,
        },
      },
    });
  } catch (error) {
    console.error('Get admin stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching platform statistics',
    });
  }
});

// @route   GET /api/admin/stats/monthly
// @desc    Get monthly donation stats for charts
// @access  Private (Admin only)
router.get('/stats/monthly', protect, authorize('admin'), async (req, res) => {
  try {
    const monthlyDonations = await FoodDonation.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
          totalServings: { $sum: '$servings' },
          totalQuantity: { $sum: '$quantity' },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 },
      },
      {
        $limit: 12,
      },
    ]);

    const monthlyDeliveries = await DeliveryRecord.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
          totalServings: { $sum: '$servings' },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 },
      },
      {
        $limit: 12,
      },
    ]);

    res.json({
      success: true,
      monthlyDonations,
      monthlyDeliveries,
    });
  } catch (error) {
    console.error('Get monthly stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching monthly statistics',
    });
  }
});

// @route   GET /api/admin/stats/categories
// @desc    Get category-wise stats for charts
// @access  Private (Admin only)
router.get('/stats/categories', protect, authorize('admin'), async (req, res) => {
  try {
    const categoryStats = await FoodDonation.aggregate([
      {
        $group: {
          _id: '$category',
          totalDonations: { $sum: 1 },
          totalServings: { $sum: '$servings' },
          totalQuantity: { $sum: '$quantity' },
          completedDonations: {
            $sum: {
              $cond: [{ $eq: ['$status', 'completed'] }, 1, 0],
            },
          },
          availableDonations: {
            $sum: {
              $cond: [{ $eq: ['$status', 'available'] }, 1, 0],
            },
          },
        },
      },
      {
        $sort: { totalDonations: -1 },
      },
    ]);

    res.json({
      success: true,
      categoryStats,
    });
  } catch (error) {
    console.error('Get category stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching category statistics',
    });
  }
});

// @route   GET /api/admin/reports/export
// @desc    Export data as CSV
// @access  Private (Admin only)
router.get('/reports/export', protect, authorize('admin'), async (req, res) => {
  try {
    const { type = 'donations' } = req.query;

    let data = [];
    let csvHeaders = '';
    let csvRows = '';

    if (type === 'donations') {
      data = await FoodDonation.find()
        .populate('donor', 'name email organizationName')
        .sort({ createdAt: -1 })
        .lean();

      csvHeaders =
        'ID,Food Name,Category,Quantity,Unit,Servings,Status,Donor Name,Donor Email,Pickup City,Created At\n';

      csvRows = data
        .map(
          (d) =>
            `${d._id},"${d.foodName}","${d.category}",${d.quantity},${d.quantityUnit},${d.servings},${d.status},"${d.donor ? d.donor.name : 'N/A'}","${d.donor ? d.donor.email : 'N/A'}","${d.pickupCity}",${d.createdAt}`
        )
        .join('\n');
    } else if (type === 'users') {
      data = await User.find().select('-password').sort({ createdAt: -1 }).lean();

      csvHeaders = 'ID,Name,Email,Role,Phone,City,Organization,Active,Verified,Created At\n';

      csvRows = data
        .map(
          (u) =>
            `${u._id},"${u.name}","${u.email}",${u.role},"${u.phone || ''}","${u.city || ''}","${u.organizationName || ''}",${u.isActive},${u.isVerified},${u.createdAt}`
        )
        .join('\n');
    } else if (type === 'deliveries') {
      data = await DeliveryRecord.find()
        .populate('donor', 'name email')
        .populate('receiver', 'name email')
        .populate('volunteer', 'name email')
        .sort({ createdAt: -1 })
        .lean();

      csvHeaders =
        'ID,Food Name,Category,Quantity,Unit,Servings,Donor,Receiver,Volunteer,Confirmed,Rating,Created At\n';

      csvRows = data
        .map(
          (d) =>
            `${d._id},"${d.foodName}","${d.category}",${d.quantity},${d.quantityUnit},${d.servings},"${d.donor ? d.donor.name : 'N/A'}","${d.receiver ? d.receiver.name : 'N/A'}","${d.volunteer ? d.volunteer.name : 'N/A'}",${d.deliveryConfirmedByNGO},${d.rating || 'N/A'},${d.createdAt}`
        )
        .join('\n');
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid export type. Use: donations, users, or deliveries',
      });
    }

    const csv = csvHeaders + csvRows;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=${type}_export_${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while exporting data',
    });
  }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete user
// @access  Private (Admin only)
router.delete('/users/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account',
      });
    }

    // Delete related data
    if (user.role === 'ngo') {
      await NGOProfile.findOneAndDelete({ user: user._id });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting user',
    });
  }
});

module.exports = router;
