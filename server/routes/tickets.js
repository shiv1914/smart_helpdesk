import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { createTicket, getTickets, getTicket, replyTicket, assignTicket } from "../controllers/ticketController.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, requireRole(["user", "agent", "admin"]), createTicket);
router.get("/", authMiddleware, getTickets);
router.get("/:id", authMiddleware, getTicket);
router.post("/:id/reply", authMiddleware, requireRole(["agent"]), replyTicket);
router.post("/:id/assign", authMiddleware, requireRole(["agent", "admin"]), assignTicket);

export default router;
