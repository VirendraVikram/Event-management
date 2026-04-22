const { validationResult } = require('express-validator');
const Vendor = require('../models/Vendor');

// @desc  Get all vendors (filterable by category)
// @route GET /api/vendors
const getVendors = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const vendors = await Vendor.find(filter).select('-password').populate('membershipId');
    res.json({ success: true, data: vendors });
  } catch (error) {
    next(error);
  }
};

// @desc  Get single vendor
// @route GET /api/vendors/:id
const getVendorById = async (req, res, next) => {
  try {
    const vendor = await Vendor.findById(req.params.id).select('-password').populate('membershipId');
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });
    res.json({ success: true, data: vendor });
  } catch (error) {
    next(error);
  }
};

// @desc  Update vendor
// @route PUT /api/vendors/:id
const updateVendor = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });

    // Vendor can only update own profile; admin can update any
    if (req.user.role === 'vendor' && vendor._id.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this vendor' });
    }

    const { name, email, category } = req.body;
    if (name) vendor.name = name;
    if (email) vendor.email = email;
    if (category) vendor.category = category;

    const updated = await vendor.save();
    res.json({ success: true, data: { id: updated._id, name: updated.name, email: updated.email, category: updated.category } });
  } catch (error) {
    next(error);
  }
};

// @desc  Delete vendor
// @route DELETE /api/vendors/:id
const deleteVendor = async (req, res, next) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });
    res.json({ success: true, message: 'Vendor deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getVendors, getVendorById, updateVendor, deleteVendor };
