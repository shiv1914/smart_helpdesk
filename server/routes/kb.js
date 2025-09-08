import express from "express";
import { searchKB, createArticle, updateArticle, deleteArticle } from "../controllers/kbController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();
router.get("/", searchKB);
router.post("/", authMiddleware, requireRole(["admin"]), createArticle);
router.put("/:id", authMiddleware, requireRole(["admin"]), updateArticle);
router.delete("/:id", authMiddleware, requireRole(["admin"]), deleteArticle);

export default router;
