import express from "express";
import { getAudit } from "../controllers/auditController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/:id", authMiddleware, getAudit);

export default router;
