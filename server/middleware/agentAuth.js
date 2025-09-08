import jwt from "jsonwebtoken";
import Agent from "../models/AgentModel.js";

export const agentAuth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    
    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    if (decoded.type !== "agent") {
      return res.status(401).json({ message: "Invalid token type" });
    }

    const agent = await Agent.findById(decoded.id);
    if (!agent || !agent.isActive) {
      return res.status(401).json({ message: "Agent not found or inactive" });
    }

    req.agent = { id: decoded.id, role: decoded.role };
    next();
  } catch (error) {
    console.error("Agent auth error:", error);
    res.status(401).json({ message: "Token is not valid" });
  }
};