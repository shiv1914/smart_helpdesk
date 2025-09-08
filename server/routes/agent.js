import express from "express";
import { 
  agentLogin, 
  agentRegister, 
  getAgentProfile, 
  updateAgentProfile,
  changeAgentPassword 
} from "../controllers/agentAuth.js";
import { agentAuth } from "../middleware/agentAuth.js";
import { check } from "express-validator";

const router = express.Router();

// Public routes
router.post("/login", agentLogin);

// Protected routes
router.post(
  "/register", 
  [
    check('email').isEmail().withMessage('Enter a valid email address'),
    check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
  ],
  agentAuth, 
  agentRegister
);
router.get("/profile", agentAuth, getAgentProfile);
router.put("/profile", agentAuth, updateAgentProfile);
router.put("/change-password", agentAuth, changeAgentPassword);

export default router;