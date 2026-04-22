const express = require('express');
const { body } = require('express-validator');
const { createRequest, getRequestsByVendor, getRequestsByUser, updateRequestStatus } = require('../controllers/requestItemController');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, requireRole('user'), [
  body('vendorId').notEmpty().withMessage('Vendor ID is required'),
  body('itemName').trim().notEmpty().withMessage('Item name is required')
], createRequest);

router.get('/vendor', protect, requireRole('vendor'), getRequestsByVendor);
router.get('/my', protect, requireRole('user'), getRequestsByUser);
router.put('/:id', protect, requireRole('vendor'), updateRequestStatus);

module.exports = router;
