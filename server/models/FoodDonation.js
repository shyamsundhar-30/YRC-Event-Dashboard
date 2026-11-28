const mongoose = require('mongoose');

const foodDonationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Donor is required'],
    },
    foodName: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true,
      maxlength: [200, 'Food name cannot exceed 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Cooked Food', 'Packaged Food', 'Fruits', 'Vegetables', 'Bakery Items'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
    },
    quantityUnit: {
      type: String,
      required: [true, 'Quantity unit is required'],
      enum: ['kg', 'items', 'plates', 'packets'],
    },
    servings: {
      type: Number,
      required: [true, 'Number of servings is required'],
      min: [1, 'Servings must be at least 1'],
    },
    preparationTime: {
      type: Date,
      required: [true, 'Preparation time is required'],
    },
    expiryTime: {
      type: Date,
      required: [true, 'Expiry time is required'],
    },
    pickupAddress: {
      type: String,
      required: [true, 'Pickup address is required'],
      trim: true,
    },
    pickupCity: {
      type: String,
      required: [true, 'Pickup city is required'],
      trim: true,
    },
    pickupState: {
      type: String,
      required: [true, 'Pickup state is required'],
      trim: true,
    },
    pickupLat: {
      type: Number,
    },
    pickupLng: {
      type: Number,
    },
    specialInstructions: {
      type: String,
      trim: true,
      maxlength: [500, 'Special instructions cannot exceed 500 characters'],
    },
    foodImage: {
      type: String,
    },
    status: {
      type: String,
      enum: [
        'available',
        'requested',
        'approved',
        'assigned',
        'collected',
        'delivered',
        'completed',
        'expired',
        'cancelled',
      ],
      default: 'available',
    },
    safetyDeclaration: {
      type: Boolean,
      required: [true, 'Safety declaration is required'],
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: isExpired
foodDonationSchema.virtual('isExpired').get(function () {
  return this.expiryTime < new Date();
});

// Pre-save: auto-set status to 'expired' if expiryTime has passed
foodDonationSchema.pre('save', function (next) {
  if (
    this.expiryTime < new Date() &&
    this.status !== 'completed' &&
    this.status !== 'cancelled' &&
    this.status !== 'delivered'
  ) {
    this.status = 'expired';
  }
  next();
});

// Index for efficient queries
foodDonationSchema.index({ status: 1, pickupCity: 1, category: 1 });
foodDonationSchema.index({ donor: 1, createdAt: -1 });

module.exports = mongoose.model('FoodDonation', foodDonationSchema);
