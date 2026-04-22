const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, required: true },
  ownerType: { type: String, enum: ['User', 'Vendor'], required: true },
  duration: {
    type: String,
    enum: ['6 months', '1 year', '2 years'],
    default: '6 months'
  },
  startDate: { type: Date, default: Date.now },
  expiryDate: { type: Date, required: true },
  active: { type: Boolean, default: true },
  membershipNumber: { type: String, unique: true }
});

// Auto-generate membership number before saving
membershipSchema.pre('save', async function (next) {
  if (!this.membershipNumber) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Membership').countDocuments();
    this.membershipNumber = `MEM-${year}-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Membership', membershipSchema);
