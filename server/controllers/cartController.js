// Cart is managed client-side via Redux (cartSlice.js)
// This file is a placeholder for optional server-side cart endpoints

const getCart = (req, res) => {
  res.json({ success: true, message: 'Cart is managed client-side via Redux. See cartSlice.js.' });
};

module.exports = { getCart };
