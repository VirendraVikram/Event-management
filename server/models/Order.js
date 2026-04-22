const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      name: String,
      price: Number,
      quantity: Number,
      vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' }
    }
  ],
  total: { type: Number, required: true },
  name: String,
  email: String,
  address: String,
  city: String,
  state: String,
  pinCode: String,
  phone: String,
  paymentMethod: { type: String, enum: ['Cash', 'UPI'], required: true },
  status: {
    type: String,
    enum: ['Pending', 'Received', 'Ready for Shipping', 'Out for Delivery', 'Delivered'],
    default: 'Pending'
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
