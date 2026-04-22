const { validationResult } = require('express-validator');
const Order = require('../models/Order');

// @desc  Place a new order
// @route POST /api/orders
const placeOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { items, total, name, email, address, city, state, pinCode, phone, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must have at least one item' });
    }

    const order = await Order.create({
      userId: req.user.id,
      items,
      total,
      name,
      email,
      address,
      city,
      state,
      pinCode,
      phone,
      paymentMethod
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @desc  Get logged-in user's orders
// @route GET /api/orders/my
const getOrdersByUser = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all orders containing vendor's products
// @route GET /api/orders/vendor
const getOrdersByVendor = async (req, res, next) => {
  try {
    const orders = await Order.find({ 'items.vendorId': req.user.id }).sort({ createdAt: -1 });
    // Filter items to only show this vendor's items
    const filtered = orders.map(order => ({
      ...order.toObject(),
      items: order.items.filter(item => item.vendorId && item.vendorId.toString() === req.user.id)
    }));
    res.json({ success: true, data: filtered });
  } catch (error) {
    next(error);
  }
};

// @desc  Update order status
// @route PUT /api/orders/:id/status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Received', 'Ready for Shipping', 'Out for Delivery', 'Delivered'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    // Verify vendor owns at least one item in this order
    const hasItem = order.items.some(item => item.vendorId && item.vendorId.toString() === req.user.id);
    if (!hasItem && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this order' });
    }

    order.status = status;
    await order.save();
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete order
// @route DELETE /api/orders/:id
const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    const hasItem = order.items.some(item => item.vendorId && item.vendorId.toString() === req.user.id);
    if (!hasItem && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this order' });
    }

    await order.deleteOne();
    res.json({ success: true, message: 'Order deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { placeOrder, getOrdersByUser, getOrdersByVendor, updateOrderStatus, deleteOrder };
