const express = require('express');
const router = express.Router();

router.use('/auth', require('./authRoutes'));
router.use('/vendors', require('./vendorRoutes'));
router.use('/products', require('./productRoutes'));
router.use('/orders', require('./orderRoutes'));
router.use('/request-items', require('./requestItemRoutes'));
router.use('/admin', require('./adminRoutes'));

module.exports = router;
