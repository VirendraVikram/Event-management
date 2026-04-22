const express = require('express');
const { getVendors, getVendorById, updateVendor, deleteVendor } = require('../controllers/vendorController');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', protect, requireRole('user', 'admin', 'vendor'), getVendors);
router.get('/:id', protect, getVendorById);
router.put('/:id', protect, requireRole('admin', 'vendor'), updateVendor);
router.delete('/:id', protect, requireRole('admin'), deleteVendor);

module.exports = router;
