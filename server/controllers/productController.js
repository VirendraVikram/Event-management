const { validationResult } = require('express-validator');
const Product = require('../models/Product');

// @desc  Get all products for a vendor
// @route GET /api/products/vendor/:vendorId
const getProductsByVendor = async (req, res, next) => {
  try {
    const products = await Product.find({ vendorId: req.params.vendorId });
    res.json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @desc  Add new product (vendor only)
// @route POST /api/products
const addProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { name, price } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const product = await Product.create({
      vendorId: req.user.id,
      name,
      price: parseFloat(price),
      imageUrl
    });
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc  Update product
// @route PUT /api/products/:id
const updateProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    if (product.vendorId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this product' });
    }

    const { name, price } = req.body;
    if (name) product.name = name;
    if (price !== undefined) product.price = parseFloat(price);
    if (req.file) product.imageUrl = `/uploads/${req.file.filename}`;

    const updated = await product.save();
    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete product
// @route DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    if (product.vendorId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this product' });
    }

    await product.deleteOne();
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProductsByVendor, addProduct, updateProduct, deleteProduct };
