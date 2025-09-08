// server/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Article from "./models/Article.js";
import Ticket from "./models/Ticket.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear old data
    await User.deleteMany();
    await Article.deleteMany();
    await Ticket.deleteMany();

    // Users
    const adminPass = await bcrypt.hash("admin123", 10);
    const agentPass = await bcrypt.hash("agent123", 10);
    const userPass = await bcrypt.hash("user123", 10);

    const admin = await User.create({ name: "Admin", email: "admin@test.com", passwordHash: adminPass, role: "admin" });
    const agent = await User.create({ name: "Agent", email: "agent@test.com", passwordHash: agentPass, role: "agent" });
    const endUser = await User.create({ name: "End User", email: "user@test.com", passwordHash: userPass, role: "user" });

    console.log("👤 Users seeded");

    // KB Articles
    await Article.insertMany([
      { title: "Reset Password", body: "Steps to reset your password...", tags: ["password", "account"], status: "published" },
      { title: "Refund Policy", body: "Our refund policy is...", tags: ["refund", "payment"], status: "published" },
    ]);

    console.log("📘 KB Articles seeded");

    // Tickets
    await Ticket.insertMany([
      { title: "Cannot login", description: "Forgot my password", category: "auth", createdBy: endUser._id },
      { title: "Refund request", description: "Order not received", category: "payment", createdBy: endUser._id },
    ]);

    console.log("🎫 Tickets seeded");
    console.log("✅ Seeding complete");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
