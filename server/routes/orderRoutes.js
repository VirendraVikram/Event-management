const express = require('express');
const { body } = require('express-validator');
const { placeOrder, getOrdersByUser, getOrdersByVendor, updateOrderStatus, deleteOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

const router = express.Router();

const orderValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('address').trim().notEmpty().withMessage('Address is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('pinCode').matches(/^\d{6}$/).withMessage('Pin code must be exactly 6 digits'),
  body('phone').matches(/^\d{10}$/).withMessage('Phone must be exactly 10 digits'),
  body('paymentMethod').isIn(['Cash', 'UPI']).withMessage('Payment method must be Cash or UPI'),
  body('total').isFloat({ min: 0 }).withMessage('Total must be a positive number')
];

router.post('/', protect, requireRole('user'), orderValidation, placeOrder);
router.get('/my', protect, requireRole('user'), getOrdersByUser);
router.get('/vendor', protect, requireRole('vendor'), getOrdersByVendor);
router.put('/:id/status', protect, requireRole('vendor', 'admin'), updateOrderStatus);
router.delete('/:id', protect, requireRole('vendor', 'admin'), deleteOrder);

module.exports = router;
