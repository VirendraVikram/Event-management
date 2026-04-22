export const ROLES = {
  ADMIN: 'admin',
  VENDOR: 'vendor',
  USER: 'user',
};

export const ORDER_STATUS = [
  'Pending',
  'Received',
  'Ready for Shipping',
  'Out for Delivery',
  'Delivered',
];

export const CATEGORIES = ['Catering', 'Florist', 'Decoration', 'Lighting'];

export const MEMBERSHIP_DURATIONS = ['6 months', '1 year', '2 years'];

export const PAYMENT_METHODS = ['Cash', 'UPI'];

export const API_ENDPOINTS = {
  AUTH: {
    ADMIN_LOGIN:   '/auth/admin-login',
    VENDOR_LOGIN:  '/auth/vendor-login',
    USER_LOGIN:    '/auth/user-login',
    VENDOR_SIGNUP: '/auth/vendor-signup',
    USER_SIGNUP:   '/auth/user-signup',
  },
  VENDORS:       '/vendors',
  PRODUCTS:      '/products',
  ORDERS:        '/orders',
  REQUEST_ITEMS: '/request-items',
  ADMIN: {
    USERS:       '/admin/users',
    VENDORS:     '/admin/vendors',
    MEMBERSHIPS: '/admin/memberships',
  },
};
