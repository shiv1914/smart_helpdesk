// index.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import bcrypt from "bcryptjs";
import agentRoutes from "./routes/agent.js";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import kbRoutes from "./routes/kb.js";
import ticketRoutes from "./routes/tickets.js";

import configRoutes from "./routes/config.js";
import auditRoutes from "./routes/audit.js";
import Admin from './models/AdminModel.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: "GET,POST,PUT,DELETE",
  credentials: true
}));

app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/auth", adminRoutes);
app.use("/api/agent", agentRoutes);

app.use("/api/kb", kbRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/agent", agentRoutes);
app.use("/api/config", configRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/admin", adminRoutes);


app.get("/healthz", (req, res) => res.json({ status: "ok" }));

// Function to create the first admin user
async function createFirstAdmin() {
  try {
    console.log("🔍 Checking for existing admin users...");
    
    // Check if any admin exists
    const adminCount = await Admin.countDocuments();
    
    if (adminCount === 0) {
      console.log("📝 No admin users found. Creating first admin...");
      
      const adminData = {
        name: "Super Admin",
        email: "admin@example.com",
        password: "admin123", // Change this to a secure password
        role: "super_admin",
        permissions: ["users", "tickets", "admin_management"]
      };
      
      // Hash the password
      const passwordHash = await bcrypt.hash(adminData.password, 12);
      
      // Create the admin user
      const admin = await Admin.create({
        name: adminData.name,
        email: adminData.email,
        passwordHash: passwordHash,
        role: adminData.role,
        permissions: adminData.permissions,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      console.log("✅ First admin user created successfully!");
      console.log("📧 Email:", adminData.email);
      console.log("🔑 Password:", adminData.password);
      console.log("👤 Admin ID:", admin._id);
      console.log("⚠️  IMPORTANT: Please change the default password after first login!");
      
    } else {
      console.log("✅ Admin users already exist. Skipping admin creation.");
    }
  } catch (error) {
    console.error("❌ Error creating admin user:", error);
  }
}

const PORT = process.env.PORT || 5001;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log("✅ MongoDB Connected");
  
  // Create first admin user if none exists
  await createFirstAdmin();
  
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 Frontend URL: http://localhost:5173`);
    console.log(`🔧 API Base URL: http://localhost:${PORT}/api`);
    console.log(`🔐 Admin Login URL: http://localhost:5173/admin/login`);
  });
})
.catch((err) => {
  console.error("❌ MongoDB Error:", err);
  process.exit(1);
});
