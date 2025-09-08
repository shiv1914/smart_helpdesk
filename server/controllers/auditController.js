import AuditLog from "../models/AuditLog.js";

export async function getAudit(req, res) {
  const logs = await AuditLog.find({ ticketId: req.params.id }).sort({ timestamp: 1 });
  res.json(logs);
}
