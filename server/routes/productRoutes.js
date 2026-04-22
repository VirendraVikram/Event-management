const express = require('express');
const { body } = require('express-validator');
const { getProductsByVendor, addProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number')
];

router.get('/vendor/:vendorId', protect, getProductsByVendor);
router.post('/', protect, requireRole('vendor'), upload.single('image'), productValidation, addProduct);
router.put('/:id', protect, requireRole('vendor'), upload.single('image'), updateProduct);
router.delete('/:id', protect, requireRole('vendor'), deleteProduct);

module.exports = router;
