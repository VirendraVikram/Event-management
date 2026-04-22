import * as Yup from 'yup';

// ─── Auth Schemas ──────────────────────────────────────────────────────
export const loginSchema = Yup.object({
  email:    Yup.string().email('Valid email required').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export const userSignupSchema = Yup.object({
  name:     Yup.string().trim().min(2, 'Name too short').required('Name is required'),
  email:    Yup.string().email('Valid email required').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export const vendorSignupSchema = Yup.object({
  name:     Yup.string().trim().min(2, 'Name too short').required('Name is required'),
  email:    Yup.string().email('Valid email required').required('Email is required'),
  password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  category: Yup.string().oneOf(['Catering','Florist','Decoration','Lighting'], 'Select a valid category').required('Category is required'),
});

// ─── Product Schema ────────────────────────────────────────────────────
export const productSchema = Yup.object({
  name:  Yup.string().trim().required('Product name is required'),
  price: Yup.number().typeError('Price must be a number').min(0, 'Price must be positive').required('Price is required'),
});

// ─── Checkout / Order Schema ───────────────────────────────────────────
export const checkoutSchema = Yup.object({
  name:          Yup.string().trim().required('Name is required'),
  email:         Yup.string().email('Valid email required').required('Email is required'),
  address:       Yup.string().trim().required('Address is required'),
  city:          Yup.string().trim().required('City is required'),
  state:         Yup.string().trim().required('State is required'),
  pinCode:       Yup.string().matches(/^\d{6}$/, 'Pin code must be 6 digits').required('Pin code is required'),
  phone:         Yup.string().matches(/^\d{10}$/, 'Phone must be 10 digits').required('Phone is required'),
  paymentMethod: Yup.string().oneOf(['Cash','UPI'], 'Select a payment method').required('Payment method is required'),
});

// ─── Request Item Schema ───────────────────────────────────────────────
export const requestItemSchema = Yup.object({
  vendorId: Yup.string().required('Please select a vendor'),
  itemName: Yup.string().trim().required('Item name is required'),
});

// ─── Membership Schema ─────────────────────────────────────────────────
export const membershipSchema = Yup.object({
  ownerId:   Yup.string().required('Owner is required'),
  ownerType: Yup.string().oneOf(['User','Vendor']).required('Owner type is required'),
  duration:  Yup.string().oneOf(['6 months','1 year','2 years'], 'Invalid duration').required('Duration is required'),
});

// ─── Admin User/Vendor Form Schema ─────────────────────────────────────
export const adminUserSchema = Yup.object({
  name:     Yup.string().trim().required('Name is required'),
  email:    Yup.string().email('Valid email required').required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters').when('isEdit', { is: false, then: (s) => s.required('Password is required') }),
});

export const adminVendorSchema = Yup.object({
  name:     Yup.string().trim().required('Name is required'),
  email:    Yup.string().email('Valid email required').required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters'),
  category: Yup.string().oneOf(['Catering','Florist','Decoration','Lighting']).required('Category is required'),
});
