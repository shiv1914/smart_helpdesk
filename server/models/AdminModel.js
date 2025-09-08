// createAdmin.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Admin Schema
const AdminSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: "admin", enum: ["admin", "super_admin"] },
  isActive: { type: Boolean, default: true },
  permissions: [{
    type: String,
    enum: ["users", "tickets", "analytics", "settings", "admin_management"]
  }],
  lastLogin: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" }
}, { timestamps: true });

const Admin = mongoose.model("Admin", AdminSchema);

async function createAdmin() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    const adminData = {
      name: "Super Admin",
      email: "admin@example.com",
      password: "admin123", // Plain text password
      role: "super_admin",
      permissions: ["users", "tickets", "analytics", "settings", "admin_management"]
    };

    // Check if admin exists
    const existingAdmin = await Admin.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log('⚠️ Admin already exists!');
      console.log('📧 Email:', existingAdmin.email);
      return;
    }

    // Hash password
    console.log('🔐 Hashing password...');
    const passwordHash = await bcrypt.hash(adminData.password, 12);

    // Create admin
    console.log('👤 Creating admin user...');
    const newAdmin = await Admin.create({
      name: adminData.name,
      email: adminData.email,
      passwordHash,
      role: adminData.role,
      permissions: adminData.permissions,
      isActive: true
    });

    console.log('🎉 Admin created successfully!');
    console.log('==========================================');
    console.log('📧 Email:', adminData.email);
    console.log('🔑 Password:', adminData.password);
    console.log('👤 Name:', adminData.name);
    console.log('🎭 Role:', adminData.role);
    console.log('🆔 Admin ID:', newAdmin._id);
    console.log('📅 Created At:', newAdmin.createdAt);
    console.log('==========================================');
    console.log('⚠️ IMPORTANT: Change the password after first login!');

    // Close connection
    await mongoose.disconnect();

  } catch (error) {
    console.error('❌ Error creating admin:', error);
    if (error.code === 11000) {
      console.log('📧 Email already exists in database');
    }
  }
}

createAdmin();
export default Admin;
