const express = require('express');
const { body } = require('express-validator');
const { adminLogin, vendorLogin, userLogin, vendorSignup, userSignup } = require('../controllers/authController');

const router = express.Router();

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

const signupValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

router.post('/admin-login', loginValidation, adminLogin);
router.post('/vendor-login', loginValidation, vendorLogin);
router.post('/user-login', loginValidation, userLogin);
router.post('/vendor-signup', [
  ...signupValidation,
  body('category').isIn(['Catering', 'Florist', 'Decoration', 'Lighting']).withMessage('Invalid category')
], vendorSignup);
router.post('/user-signup', signupValidation, userSignup);

module.exports = router;
