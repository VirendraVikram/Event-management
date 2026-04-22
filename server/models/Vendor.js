const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const vendorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  category: {
    type: String,
    enum: ['Catering', 'Florist', 'Decoration', 'Lighting'],
    required: true
  },
  role: { type: String, enum: ['vendor'], default: 'vendor' },
  membershipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Membership', default: null },
  createdAt: { type: Date, default: Date.now }
});

vendorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

vendorSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Vendor', vendorSchema);
