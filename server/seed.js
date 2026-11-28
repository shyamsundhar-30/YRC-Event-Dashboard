require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const FoodDonation = require('./models/FoodDonation');
const FoodRequest = require('./models/FoodRequest');
const VolunteerAssignment = require('./models/VolunteerAssignment');
const DeliveryRecord = require('./models/DeliveryRecord');
const NGOProfile = require('./models/NGOProfile');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodshare';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear all collections
    await Promise.all([
      User.deleteMany({}),
      FoodDonation.deleteMany({}),
      FoodRequest.deleteMany({}),
      VolunteerAssignment.deleteMany({}),
      DeliveryRecord.deleteMany({}),
      NGOProfile.deleteMany({}),
    ]);
    console.log('Cleared all collections');

    // Create users
    const admin = await User.create({ name: 'Admin YRC', email: 'admin@foodshare.com', password: 'admin123', phone: '9876543210', role: 'admin', address: 'YRC Office, Main Campus', city: 'Chennai', state: 'Tamil Nadu', isVerified: true });

    const donor1 = await User.create({ name: 'Green Leaf Restaurant', email: 'greenleaf@demo.com', password: 'demo123', phone: '9876543211', role: 'donor', address: '12 MG Road, Anna Nagar', city: 'Chennai', state: 'Tamil Nadu', organizationName: 'Green Leaf Restaurant', organizationType: 'restaurant', isVerified: true });

    const donor2 = await User.create({ name: 'Grand Hotel', email: 'grandhotel@demo.com', password: 'demo123', phone: '9876543212', role: 'donor', address: '45 Beach Road, T Nagar', city: 'Chennai', state: 'Tamil Nadu', organizationName: 'Grand Hotel Chennai', organizationType: 'hotel', isVerified: true });

    const donor3 = await User.create({ name: 'Rahul Kumar', email: 'rahul@demo.com', password: 'demo123', phone: '9876543213', role: 'donor', address: '78 Lake View, Adyar', city: 'Chennai', state: 'Tamil Nadu', organizationType: 'individual', isVerified: true });

    const ngo1 = await User.create({ name: 'Hope Foundation', email: 'hopefoundation@demo.com', password: 'demo123', phone: '9876543214', role: 'ngo', address: '23 Gandhi Street, Mylapore', city: 'Chennai', state: 'Tamil Nadu', organizationName: 'Hope Foundation', isVerified: true });

    const ngo2 = await User.create({ name: 'Feed India Trust', email: 'feedindia@demo.com', password: 'demo123', phone: '9876543215', role: 'ngo', address: '56 Nehru Road, Tambaram', city: 'Chennai', state: 'Tamil Nadu', organizationName: 'Feed India Trust', isVerified: false });

    const vol1 = await User.create({ name: 'Priya Sharma', email: 'priya@demo.com', password: 'demo123', phone: '9876543216', role: 'volunteer', address: 'Block A, Hostel 3, SRM University', city: 'Chennai', state: 'Tamil Nadu', isVerified: true });

    const vol2 = await User.create({ name: 'Amit Patel', email: 'amit@demo.com', password: 'demo123', phone: '9876543217', role: 'volunteer', address: 'Block B, Hostel 5, SRM University', city: 'Chennai', state: 'Tamil Nadu', isVerified: true });

    const vol3 = await User.create({ name: 'Sneha Reddy', email: 'sneha@demo.com', password: 'demo123', phone: '9876543218', role: 'volunteer', address: 'Block C, Hostel 2, SRM University', city: 'Chennai', state: 'Tamil Nadu', isVerified: true });

    console.log('Created users');

    // Create NGO profiles
    await NGOProfile.create({ user: ngo1._id, organizationName: 'Hope Foundation', registrationNumber: 'NGO-TN-2020-1234', description: 'We serve meals to homeless and underprivileged communities across Chennai.', website: 'https://hopefoundation.org', operatingAreas: ['Chennai', 'Kanchipuram', 'Tiruvallur'], beneficiaryCount: 5000, foundedYear: 2015, verificationStatus: 'verified', verifiedBy: admin._id, verifiedAt: new Date() });

    await NGOProfile.create({ user: ngo2._id, organizationName: 'Feed India Trust', registrationNumber: 'NGO-TN-2021-5678', description: 'Feed India Trust works to eliminate hunger by redistributing surplus food.', website: 'https://feedindia.org', operatingAreas: ['Chennai', 'Coimbatore'], beneficiaryCount: 3000, foundedYear: 2018, verificationStatus: 'pending' });

    console.log('Created NGO profiles');

    // Create food donations
    const now = new Date();
    const h = (hrs) => new Date(now.getTime() + hrs * 60 * 60 * 1000);
    const ago = (hrs) => new Date(now.getTime() - hrs * 60 * 60 * 1000);

    const d1 = await FoodDonation.create({ donor: donor1._id, foodName: 'Vegetable Biryani', category: 'Cooked Food', quantity: 20, quantityUnit: 'kg', servings: 40, preparationTime: ago(2), expiryTime: h(6), pickupAddress: '12 MG Road, Anna Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Keep covered and warm. Contains mild spices.', safetyDeclaration: true, status: 'available' });

    const d2 = await FoodDonation.create({ donor: donor1._id, foodName: 'Mixed Fruit Salad', category: 'Fruits', quantity: 10, quantityUnit: 'kg', servings: 30, preparationTime: ago(1), expiryTime: h(8), pickupAddress: '12 MG Road, Anna Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Refrigerated. Contains seasonal fruits.', safetyDeclaration: true, status: 'available' });

    const d3 = await FoodDonation.create({ donor: donor2._id, foodName: 'Paneer Butter Masala with Naan', category: 'Cooked Food', quantity: 15, quantityUnit: 'kg', servings: 25, preparationTime: ago(3), expiryTime: h(4), pickupAddress: '45 Beach Road, T Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Packed in separate containers. Naan in bags.', safetyDeclaration: true, status: 'available' });

    const d4 = await FoodDonation.create({ donor: donor2._id, foodName: 'Assorted Bakery Items', category: 'Bakery Items', quantity: 50, quantityUnit: 'items', servings: 50, preparationTime: ago(5), expiryTime: h(20), pickupAddress: '45 Beach Road, T Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Includes bread, cookies, and muffins. Individually packed.', safetyDeclaration: true, status: 'available' });

    const d5 = await FoodDonation.create({ donor: donor3._id, foodName: 'Home-cooked Rice and Sambar', category: 'Cooked Food', quantity: 8, quantityUnit: 'kg', servings: 15, preparationTime: ago(1), expiryTime: h(5), pickupAddress: '78 Lake View, Adyar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Traditional South Indian meal. Vegetarian.', safetyDeclaration: true, status: 'requested' });

    const d6 = await FoodDonation.create({ donor: donor1._id, foodName: 'Packaged Snacks', category: 'Packaged Food', quantity: 100, quantityUnit: 'packets', servings: 100, preparationTime: ago(24), expiryTime: h(720), pickupAddress: '12 MG Road, Anna Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Sealed packets. Various snacks.', safetyDeclaration: true, status: 'approved' });

    const d7 = await FoodDonation.create({ donor: donor2._id, foodName: 'Fresh Vegetables Assortment', category: 'Vegetables', quantity: 25, quantityUnit: 'kg', servings: 50, preparationTime: ago(4), expiryTime: h(48), pickupAddress: '45 Beach Road, T Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Mix of seasonal vegetables. Washed and sorted.', safetyDeclaration: true, status: 'assigned' });

    const d8 = await FoodDonation.create({ donor: donor3._id, foodName: 'Birthday Party Leftover Sweets', category: 'Bakery Items', quantity: 30, quantityUnit: 'items', servings: 30, preparationTime: ago(6), expiryTime: h(18), pickupAddress: '78 Lake View, Adyar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Gulab jamun and jalebi. Stored properly.', safetyDeclaration: true, status: 'completed' });

    const d9 = await FoodDonation.create({ donor: donor1._id, foodName: 'Idli and Chutney', category: 'Cooked Food', quantity: 12, quantityUnit: 'kg', servings: 35, preparationTime: ago(2), expiryTime: h(3), pickupAddress: '12 MG Road, Anna Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Fresh breakfast items. 3 chutneys included.', safetyDeclaration: true, status: 'completed' });

    const d10 = await FoodDonation.create({ donor: donor2._id, foodName: 'Fruit Juice Bottles', category: 'Packaged Food', quantity: 40, quantityUnit: 'items', servings: 40, preparationTime: ago(12), expiryTime: h(72), pickupAddress: '45 Beach Road, T Nagar', pickupCity: 'Chennai', pickupState: 'Tamil Nadu', specialInstructions: 'Sealed juice bottles. Various flavors.', safetyDeclaration: true, status: 'available' });

    console.log('Created food donations');

    // Create food requests
    const req1 = await FoodRequest.create({ donation: d5._id, requester: ngo1._id, requestMessage: 'We need food for our evening distribution at the shelter.', requestedQuantity: 8, beneficiariesCount: 15, status: 'pending' });

    const req2 = await FoodRequest.create({ donation: d6._id, requester: ngo1._id, requestMessage: 'These snacks would be great for our children\'s center.', requestedQuantity: 100, beneficiariesCount: 100, status: 'approved', approvedBy: donor1._id, approvedAt: ago(1) });

    const req3 = await FoodRequest.create({ donation: d7._id, requester: ngo2._id, requestMessage: 'We can use these vegetables for our community kitchen.', requestedQuantity: 25, beneficiariesCount: 50, status: 'approved', approvedBy: admin._id, approvedAt: ago(2) });

    const req4 = await FoodRequest.create({ donation: d8._id, requester: ngo1._id, requestMessage: 'The sweets will make the children happy!', requestedQuantity: 30, beneficiariesCount: 30, status: 'approved', approvedBy: donor3._id, approvedAt: ago(10) });

    const req5 = await FoodRequest.create({ donation: d9._id, requester: ngo2._id, requestMessage: 'Perfect for our morning meal program.', requestedQuantity: 12, beneficiariesCount: 35, status: 'approved', approvedBy: donor1._id, approvedAt: ago(5) });

    console.log('Created food requests');

    // Create volunteer assignments
    const va1 = await VolunteerAssignment.create({ volunteer: vol1._id, donation: d7._id, request: req3._id, assignedBy: admin._id, pickupStatus: 'pending', deliveryStatus: 'pending' });

    const va2 = await VolunteerAssignment.create({ volunteer: vol2._id, donation: d8._id, request: req4._id, assignedBy: admin._id, pickupStatus: 'collected', deliveryStatus: 'delivered', pickupTime: ago(8), deliveryTime: ago(7), hoursLogged: 2.5, volunteerNotes: 'Delivered to Hope Foundation shelter. All items in good condition.' });

    const va3 = await VolunteerAssignment.create({ volunteer: vol3._id, donation: d9._id, request: req5._id, assignedBy: admin._id, pickupStatus: 'collected', deliveryStatus: 'delivered', pickupTime: ago(4), deliveryTime: ago(3), hoursLogged: 1.5, volunteerNotes: 'Smooth delivery. NGO team was ready.' });

    console.log('Created volunteer assignments');

    // Create delivery records for completed donations
    await DeliveryRecord.create({ donation: d8._id, request: req4._id, assignment: va2._id, donor: donor3._id, receiver: ngo1._id, volunteer: vol2._id, foodName: 'Birthday Party Leftover Sweets', category: 'Bakery Items', quantity: 30, quantityUnit: 'items', servings: 30, pickupAddress: '78 Lake View, Adyar', deliveryAddress: '23 Gandhi Street, Mylapore', deliveryConfirmedByNGO: true, confirmedAt: ago(6), feedback: 'Sweets were fresh and well-packed. Children loved them!', rating: 5 });

    await DeliveryRecord.create({ donation: d9._id, request: req5._id, assignment: va3._id, donor: donor1._id, receiver: ngo2._id, volunteer: vol3._id, foodName: 'Idli and Chutney', category: 'Cooked Food', quantity: 12, quantityUnit: 'kg', servings: 35, pickupAddress: '12 MG Road, Anna Nagar', deliveryAddress: '56 Nehru Road, Tambaram', deliveryConfirmedByNGO: true, confirmedAt: ago(2), feedback: 'Fresh idlis. Very good quality. Thank you!', rating: 5 });

    console.log('Created delivery records');
    console.log('\n✅ Seed completed successfully!\n');
    console.log('=== Test Accounts ===');
    console.log('Admin:      admin@foodshare.com / admin123');
    console.log('Donor 1:    greenleaf@demo.com / demo123');
    console.log('Donor 2:    grandhotel@demo.com / demo123');
    console.log('Donor 3:    rahul@demo.com / demo123');
    console.log('NGO 1:      hopefoundation@demo.com / demo123');
    console.log('NGO 2:      feedindia@demo.com / demo123');
    console.log('Volunteer 1: priya@demo.com / demo123');
    console.log('Volunteer 2: amit@demo.com / demo123');
    console.log('Volunteer 3: sneha@demo.com / demo123\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
