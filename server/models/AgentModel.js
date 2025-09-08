import mongoose from "mongoose";

const agentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: "agent",
    enum: ["agent", "senior_agent", "team_lead"]
  },
  department: {
    type: String,
    default: "support",
    enum: ["support", "technical", "sales", "billing"]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  skills: [{
    type: String,
    enum: ["technical", "billing", "sales", "general"]
  }],
  ticketsAssigned: {
    type: Number,
    default: 0
  },
  ticketsResolved: {
    type: Number,
    default: 0
  },
  lastLogin: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin"
  }
}, {
  timestamps: true
});

agentSchema.index({ email: 1 });

export default mongoose.model("Agent", agentSchema);