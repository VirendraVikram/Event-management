require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Vendor = require('../models/Vendor');
const Product = require('../models/Product');
const Membership = require('../models/Membership');

const seedDatabase = async () => {
  await connectDB();
  console.log('🌱 Starting database seeding...');

  try {
    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Vendor.deleteMany({}),
      Product.deleteMany({}),
      Membership.deleteMany({})
    ]);
    console.log('🗑️  Cleared existing data');

    // ─── Create Vendors ─────────────────────────────────────────────────────
    const vendorsData = [
      { name: 'Sunshine Catering', email: 'sunshine@erp.com', password: 'vendor123', category: 'Catering' },
      { name: 'Bloom Florist',     email: 'bloom@erp.com',    password: 'vendor123', category: 'Florist' },
      { name: 'GlowUp Decor',      email: 'glow@erp.com',     password: 'vendor123', category: 'Decoration' },
      { name: 'BrightLights Co',   email: 'bright@erp.com',   password: 'vendor123', category: 'Lighting' }
    ];

    const vendors = await Vendor.insertMany(
      await Promise.all(vendorsData.map(async v => {
        const salt = await bcrypt.genSalt(10);
        return { ...v, password: await bcrypt.hash(v.password, salt) };
      }))
    );
    console.log(`✅ Created ${vendors.length} vendors`);

    const [sunshine, bloom, glow, bright] = vendors;

    // ─── Create Users ────────────────────────────────────────────────────────
    const usersData = [
      { name: 'Rahul Sharma', email: 'rahul@erp.com', password: 'user123' },
      { name: 'Priya Verma',  email: 'priya@erp.com', password: 'user123' }
    ];

    const users = await User.insertMany(
      await Promise.all(usersData.map(async u => {
        const salt = await bcrypt.genSalt(10);
        return { ...u, password: await bcrypt.hash(u.password, salt) };
      }))
    );
    console.log(`✅ Created ${users.length} users`);

    // ─── Create Products ─────────────────────────────────────────────────────
    const productsData = [
      { name: 'Wedding Buffet Package', price: 5000,  vendorId: sunshine._id },
      { name: 'Birthday Catering',      price: 2500,  vendorId: sunshine._id },
      { name: 'Rose Bouquet',           price: 800,   vendorId: bloom._id },
      { name: 'Orchid Centrepiece',     price: 1200,  vendorId: bloom._id },
      { name: 'Balloon Arch',           price: 3000,  vendorId: glow._id },
      { name: 'Theme Table Setup',      price: 4500,  vendorId: glow._id },
      { name: 'Stage Lighting Kit',     price: 8000,  vendorId: bright._id },
      { name: 'Fairy Light Canopy',     price: 3500,  vendorId: bright._id }
    ];

    const products = await Product.insertMany(productsData);
    console.log(`✅ Created ${products.length} products`);

    // ─── Create sample memberships ────────────────────────────────────────────
    const now = new Date();
    const oneYear = new Date(now); oneYear.setFullYear(now.getFullYear() + 1);

    const membership1 = await Membership.create({
      ownerId: sunshine._id, ownerType: 'Vendor', duration: '1 year',
      startDate: now, expiryDate: oneYear
    });
    await Vendor.findByIdAndUpdate(sunshine._id, { membershipId: membership1._id });

    const membership2 = await Membership.create({
      ownerId: users[0]._id, ownerType: 'User', duration: '6 months',
      startDate: now, expiryDate: new Date(now.setMonth(now.getMonth() + 6))
    });
    await User.findByIdAndUpdate(users[0]._id, { membershipId: membership2._id });

    console.log('✅ Created sample memberships');

    console.log('\n🎉 Seeding complete! Login credentials:');
    console.log('   Admin:   admin@erp.com    / admin123');
    console.log('   Vendor:  sunshine@erp.com / vendor123');
    console.log('   Vendor:  bloom@erp.com    / vendor123');
    console.log('   Vendor:  glow@erp.com     / vendor123');
    console.log('   Vendor:  bright@erp.com   / vendor123');
    console.log('   User:    rahul@erp.com    / user123');
    console.log('   User:    priya@erp.com    / user123');

  } catch (error) {
    console.error('❌ Seeding error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

seedDatabase();
