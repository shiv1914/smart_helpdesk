// routes/admin.js
import express from "express";



import { 
  adminLogin, 
  adminRegister, 
  getAdminProfile, 
  updateAdminProfile,
  changeAdminPassword ,
  getDashboardStats
} from "../controllers/adminAuth.js";

import { adminAuth, superAdminOnly } from "../middleware/adminAuth.js";
import { check } from "express-validator";  // Add validation

const router = express.Router();

// Public routes
router.post("/admin/login", adminLogin);

// Protected routes
router.post(
  "/register", 
  [
    check('email').isEmail().withMessage('Enter a valid email address'),
    check('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
  ],
  adminAuth, 
  superAdminOnly, 
  adminRegister  // Only super admin can create new admins
);
router.get("/profile", adminAuth, getAdminProfile);
router.put("/profile", adminAuth, updateAdminProfile);
router.put("/change-password", adminAuth, changeAdminPassword);
router.get("/stats", adminAuth, getDashboardStats);


export default router;
