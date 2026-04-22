const express = require('express');
const { body } = require('express-validator');
const {
  getUsers, createUser, updateUser, deleteUser,
  getAdminVendors, createAdminVendor, updateAdminVendor, deleteAdminVendor,
  getMemberships, addMembership, updateMembership
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

const router = express.Router();

// All admin routes require admin role
router.use(protect, requireRole('admin'));

const userValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')
];

const vendorValidation = [
  ...userValidation,
  body('category').isIn(['Catering', 'Florist', 'Decoration', 'Lighting']).withMessage('Invalid category')
];

const membershipValidation = [
  body('ownerId').notEmpty().withMessage('Owner ID is required'),
  body('ownerType').isIn(['User', 'Vendor']).withMessage('ownerType must be User or Vendor'),
  body('duration').isIn(['6 months', '1 year', '2 years']).withMessage('Invalid duration')
];

// Users
router.get('/users', getUsers);
router.post('/users', userValidation, createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Vendors
router.get('/vendors', getAdminVendors);
router.post('/vendors', vendorValidation, createAdminVendor);
router.put('/vendors/:id', updateAdminVendor);
router.delete('/vendors/:id', deleteAdminVendor);

// Memberships
router.get('/memberships', getMemberships);
router.post('/memberships', membershipValidation, addMembership);
router.put('/memberships/:membershipNumber', updateMembership);

module.exports = router;
