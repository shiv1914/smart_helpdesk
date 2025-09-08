import express from "express";
import { getConfig, updateConfig } from "../controllers/configController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/", getConfig);
router.put("/", authMiddleware, requireRole(["admin"]), updateConfig);

export default router;
