import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';

dotenv.config();

const admin = {
  name: process.env.ADMIN_NAME || 'Rachit Dwivedi',
  email: process.env.ADMIN_EMAIL || 'rachitdwivedi05@gmail.com',
  phone: process.env.ADMIN_PHONE || '+91 7518141142',
  password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
  role: 'admin',
  isVerified: true,
};

await connectDB();
await User.updateMany(
  { role: 'admin', email: { $ne: admin.email } },
  { $set: { role: 'farmer', isVerified: false } },
);

const existing = await User.findOne({ email: admin.email });

if (existing) {
  existing.name = admin.name;
  existing.phone = admin.phone;
  existing.role = 'admin';
  if (process.env.ADMIN_PASSWORD) existing.password = admin.password;
  await existing.save();
  console.log(`Admin updated: ${admin.email}`);
} else {
  await User.create(admin);
  console.log(`Admin created: ${admin.email}`);
}

process.exit(0);
