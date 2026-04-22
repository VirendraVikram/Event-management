const mongoose = require('mongoose');

const requestItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  itemName: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Pending', 'Acknowledged'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RequestItem', requestItemSchema);
