import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import bcrypt from 'bcryptjs';
dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const adminExists = await User.findOne({ username: 'admin' });
    if(adminExists) {
      console.log('Admin already exists');
      process.exit(0);
    }
    const hashed = await bcrypt.hash('admin123', 10);
    const admin = await User.create({ full_name: 'Admin User', email: 'admin@musicband.com', username: 'admin', password: hashed, role: 'admin' });
    console.log('Admin created:', admin.username);
    process.exit(0);
  } catch(err) {
    console.error(err);
    process.exit(1);
  }
};

createAdmin();
