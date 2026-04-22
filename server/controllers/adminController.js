const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Vendor = require('../models/Vendor');
const Membership = require('../models/Membership');

// ─── USERS ───────────────────────────────────────────────────────────────────

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').populate('membershipId');
    res.json({ success: true, data: users });
  } catch (error) { next(error); }
};

const createUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });

    const user = await User.create({ name, email, password });
    res.status(201).json({ success: true, data: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { next(error); }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const { name, email, password } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }
    await user.save();
    res.json({ success: true, data: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { next(error); }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) { next(error); }
};

// ─── VENDORS ─────────────────────────────────────────────────────────────────

const getAdminVendors = async (req, res, next) => {
  try {
    const vendors = await Vendor.find().select('-password').populate('membershipId');
    res.json({ success: true, data: vendors });
  } catch (error) { next(error); }
};

const createAdminVendor = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, password, category } = req.body;
    const existing = await Vendor.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });

    const vendor = await Vendor.create({ name, email, password, category });
    res.status(201).json({ success: true, data: { id: vendor._id, name: vendor.name, email: vendor.email, category: vendor.category } });
  } catch (error) { next(error); }
};

const updateAdminVendor = async (req, res, next) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });

    const { name, email, category, password } = req.body;
    if (name) vendor.name = name;
    if (email) vendor.email = email;
    if (category) vendor.category = category;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      vendor.password = await bcrypt.hash(password, salt);
    }
    await vendor.save();
    res.json({ success: true, data: { id: vendor._id, name: vendor.name, email: vendor.email, category: vendor.category } });
  } catch (error) { next(error); }
};

const deleteAdminVendor = async (req, res, next) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });
    res.json({ success: true, message: 'Vendor deleted successfully' });
  } catch (error) { next(error); }
};

// ─── MEMBERSHIPS ─────────────────────────────────────────────────────────────

const computeExpiry = (startDate, duration) => {
  const d = new Date(startDate);
  if (duration === '6 months') d.setMonth(d.getMonth() + 6);
  else if (duration === '1 year') d.setFullYear(d.getFullYear() + 1);
  else if (duration === '2 years') d.setFullYear(d.getFullYear() + 2);
  return d;
};

const getMemberships = async (req, res, next) => {
  try {
    const memberships = await Membership.find().sort({ createdAt: -1 });
    res.json({ success: true, data: memberships });
  } catch (error) { next(error); }
};

const addMembership = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { ownerId, ownerType, duration } = req.body;
    const startDate = new Date();
    const expiryDate = computeExpiry(startDate, duration || '6 months');

    const membership = await Membership.create({ ownerId, ownerType, duration, startDate, expiryDate });

    // Link membership to owner
    if (ownerType === 'User') {
      await User.findByIdAndUpdate(ownerId, { membershipId: membership._id });
    } else {
      await Vendor.findByIdAndUpdate(ownerId, { membershipId: membership._id });
    }

    res.status(201).json({ success: true, data: membership });
  } catch (error) { next(error); }
};

const updateMembership = async (req, res, next) => {
  try {
    const membership = await Membership.findOne({ membershipNumber: req.params.membershipNumber });
    if (!membership) return res.status(404).json({ success: false, message: 'Membership not found' });

    const { duration, active } = req.body;
    if (duration) {
      membership.duration = duration;
      membership.expiryDate = computeExpiry(membership.startDate, duration);
    }
    if (active !== undefined) membership.active = active;

    await membership.save();
    res.json({ success: true, data: membership });
  } catch (error) { next(error); }
};

module.exports = {
  getUsers, createUser, updateUser, deleteUser,
  getAdminVendors, createAdminVendor, updateAdminVendor, deleteAdminVendor,
  getMemberships, addMembership, updateMembership
};
