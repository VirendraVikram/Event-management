const { validationResult } = require('express-validator');
const RequestItem = require('../models/RequestItem');

// @desc  Create item request
// @route POST /api/request-items
const createRequest = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { vendorId, itemName } = req.body;
    const request = await RequestItem.create({
      userId: req.user.id,
      vendorId,
      itemName
    });

    res.status(201).json({ success: true, data: request });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all requests for a vendor
// @route GET /api/request-items/vendor
const getRequestsByVendor = async (req, res, next) => {
  try {
    const requests = await RequestItem.find({ vendorId: req.user.id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: requests });
  } catch (error) {
    next(error);
  }
};

// @desc  Get all requests by current user
// @route GET /api/request-items/my
const getRequestsByUser = async (req, res, next) => {
  try {
    const requests = await RequestItem.find({ userId: req.user.id })
      .populate('vendorId', 'name category')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: requests });
  } catch (error) {
    next(error);
  }
};

// @desc  Update request status (vendor acknowledges)
// @route PUT /api/request-items/:id
const updateRequestStatus = async (req, res, next) => {
  try {
    const request = await RequestItem.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });

    if (request.vendorId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    request.status = 'Acknowledged';
    await request.save();
    res.json({ success: true, data: request });
  } catch (error) {
    next(error);
  }
};

module.exports = { createRequest, getRequestsByVendor, getRequestsByUser, updateRequestStatus };
