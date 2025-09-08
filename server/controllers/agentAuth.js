import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Agent from "../models/AgentModel.js";

export const agentLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const agent = await Agent.findOne({ email, isActive: true });
    
    if (!agent) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (!agent.passwordHash) {
      return res.status(400).json({ message: "Agent account not properly configured" });
    }

    const isMatch = await bcrypt.compare(password, agent.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Update last login
    agent.lastLogin = new Date();
    await agent.save();

    const token = jwt.sign(
      { id: agent._id, role: agent.role, type: "agent" },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ 
      token, 
      agent: {
        id: agent._id,
        name: agent.name,
        email: agent.email,
        role: agent.role,
        department: agent.department
      }
    });
  } catch (err) {
    console.error("Agent login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const agentRegister = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;
    
    const existingAgent = await Agent.findOne({ email });
    if (existingAgent) {
      return res.status(400).json({ error: "Agent already exists" });
    }

    const hash = await bcrypt.hash(password, 12);
    const agent = await Agent.create({ 
      name, 
      email, 
      passwordHash: hash, 
      role: "agent",
      department: department || "support"
    });
    
    const token = jwt.sign(
      { id: agent._id, role: agent.role, type: "agent" }, 
      process.env.JWT_SECRET, 
      { expiresIn: "8h" }
    );
    
    res.json({ 
      token, 
      agent: {
        id: agent._id,
        name: agent.name,
        email: agent.email,
        role: agent.role,
        department: agent.department
      }
    });
  } catch (err) {
    console.error("Agent registration error:", err);
    res.status(400).json({ error: "Agent registration failed" });
  }
};

export const getAgentProfile = async (req, res) => {
  try {
    const agent = await Agent.findById(req.agent.id).select('-passwordHash');
    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }
    res.json({ agent });
  } catch (err) {
    console.error("Get agent profile error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const updateAgentProfile = async (req, res) => {
  try {
    const { name, email, department } = req.body;
    const agent = await Agent.findByIdAndUpdate(
      req.agent.id,
      { name, email, department },
      { new: true, select: '-passwordHash' }
    );
    res.json({ agent });
  } catch (err) {
    console.error("Update agent profile error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const changeAgentPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const agent = await Agent.findById(req.agent.id);

    const isMatch = await bcrypt.compare(currentPassword, agent.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hash = await bcrypt.hash(newPassword, 12);
    agent.passwordHash = hash;
    await agent.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Change agent password error:", err);
    res.status(500).json({ error: "Server error" });
  }
};