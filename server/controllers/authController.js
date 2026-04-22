const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Vendor = require('../models/Vendor');
const generateToken = require('../utils/generateToken');

// @desc  Admin login (hardcoded or from env)
// @route POST /api/auth/admin-login
const adminLogin = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { email, password } = req.body;
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@erp.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (email !== adminEmail || password !== adminPassword) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }

    const token = generateToken('admin_id', 'admin', 'Admin');
    res.json({ success: true, token, user: { id: 'admin_id', name: 'Admin', email, role: 'admin' } });
  } catch (error) {
    next(error);
  }
};

// @desc  Vendor login
// @route POST /api/auth/vendor-login
const vendorLogin = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { email, password } = req.body;
    const vendor = await Vendor.findOne({ email });
    if (!vendor || !(await vendor.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(vendor._id, 'vendor', vendor.name);
    res.json({
      success: true,
      token,
      user: { id: vendor._id, name: vendor.name, email: vendor.email, role: 'vendor', category: vendor.category }
    });
  } catch (error) {
    next(error);
  }
};

// @desc  User login
// @route POST /api/auth/user-login
const userLogin = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user._id, 'user', user.name);
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: 'user' }
    });
  } catch (error) {
    next(error);
  }
};

// @desc  Vendor signup
// @route POST /api/auth/vendor-signup
const vendorSignup = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, password, category } = req.body;
    const existing = await Vendor.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });

    const vendor = await Vendor.create({ name, email, password, category });
    const token = generateToken(vendor._id, 'vendor', vendor.name);
    res.status(201).json({
      success: true,
      token,
      user: { id: vendor._id, name: vendor.name, email: vendor.email, role: 'vendor', category: vendor.category }
    });
  } catch (error) {
    next(error);
  }
};

// @desc  User signup
// @route POST /api/auth/user-signup
const userSignup = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id, 'user', user.name);
    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: 'user' }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { adminLogin, vendorLogin, userLogin, vendorSignup, userSignup };
