import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/AdminModel.js";
import User from "../models/User.js";
import Ticket from "../models/Ticket.js";
export async function adminRegister(req, res) {
  try {
    const { name, email, password, role, permissions } = req.body;
    
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ error: "Admin already exists" });
    }

    const hash = await bcrypt.hash(password, 12); // Higher salt rounds for admin
    const admin = await Admin.create({ 
      name, 
      email, 
      passwordHash: hash, 
      role: role || "super_admin",
      permissions: permissions || ["users", "tickets"],
      createdBy: req.admin?.id // If created by another admin
    });
    
    const token = jwt.sign(
      { id: admin._id, role: admin.role, type: "super_admin" }, 
      process.env.JWT_SECRET, 
      { expiresIn: "8h" }
    );
    
    res.json({ 
      token, 
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        permissions: admin.permissions
      }
    });
  } catch (err) {
    console.error("Admin registration error:", err);
    res.status(400).json({ error: "Admin registration failed" });
  }
}

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email, isActive: true });
    
    if (!admin) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (!admin.passwordHash) {
      return res.status(400).json({ message: "Admin account not properly configured" });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    const token = jwt.sign(
      { id: admin._id, role: admin.role, type: "super_admin" },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ 
      token, 
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        permissions: admin.permissions
      }
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id).select('-passwordHash');
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.json({ admin });
  } catch (err) {
    console.error("Get admin profile error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const updateAdminProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const admin = await Admin.findByIdAndUpdate(
      req.admin.id,
      { name, email },
      { new: true, select: '-passwordHash' }
    );
    res.json({ admin });
  } catch (err) {
    console.error("Update admin profile error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const changeAdminPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const admin = await Admin.findById(req.admin.id);

    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hash = await bcrypt.hash(newPassword, 12);
    admin.passwordHash = hash;
    await admin.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Change admin password error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
export const getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const tickets = await Ticket.countDocuments({ status: "open" });
    const admins = await Admin.countDocuments();

    res.json({ users, tickets, admins });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};