import Article from "../models/Article.js";
import AgentSuggestion from "../models/AgentSuggestion.js";
import Ticket from "../models/Ticket.js";
import AuditLog from "../models/AuditLog.js";
import { v4 as uuidv4 } from "uuid";

export async function runTriage(ticketId) {
  const ticket = await Ticket.findById(ticketId);
  if (!ticket) return;

  const traceId = uuidv4();

  // 1. Classify
  let predictedCategory = "other";
  let confidence = 0.5;
  const text = (ticket.title + " " + ticket.description).toLowerCase();
  if (text.includes("refund") || text.includes("invoice")) {
    predictedCategory = "billing"; confidence = 0.9;
  } else if (text.includes("error") || text.includes("bug")) {
    predictedCategory = "tech"; confidence = 0.85;
  } else if (text.includes("delivery") || text.includes("shipment")) {
    predictedCategory = "shipping"; confidence = 0.88;
  }
  await AuditLog.create({ ticketId, traceId, actor: "system", action: "AGENT_CLASSIFIED", meta: { predictedCategory, confidence }});

  // 2. Retrieve KB (simple keyword search)
  const articles = await Article.find({ status: "published" });
  const matches = articles.filter(a =>
    a.title.toLowerCase().includes(predictedCategory) || a.tags.includes(predictedCategory)
  ).slice(0, 3);
  await AuditLog.create({ ticketId, traceId, actor: "system", action: "KB_RETRIEVED", meta: { matches }});

  // 3. Draft reply
  const draftReply = `Hello, we suggest:\n` + matches.map((a,i)=>`${i+1}. ${a.title}`).join("\n");
  await AuditLog.create({ ticketId, traceId, actor: "system", action: "DRAFT_GENERATED", meta: { draftReply }});

  // 4. Decision
  const config = { autoCloseEnabled: process.env.AUTO_CLOSE_ENABLED === "true", confidenceThreshold: parseFloat(process.env.CONFIDENCE_THRESHOLD || "0.78") };
  const autoClosed = config.autoCloseEnabled && confidence >= config.confidenceThreshold;

  const suggestion = await AgentSuggestion.create({
    ticketId, predictedCategory, articleIds: matches.map(m=>m._id), draftReply, confidence, autoClosed,
    modelInfo: { provider: "stub", promptVersion: "v1", latencyMs: 50 }
  });

  ticket.status = autoClosed ? "resolved" : "waiting_human";
  ticket.agentSuggestionId = suggestion._id;
  await ticket.save();

  await AuditLog.create({ ticketId, traceId, actor: "system", action: autoClosed ? "AUTO_CLOSED" : "ASSIGNED_TO_HUMAN", meta: { suggestionId: suggestion._id }});

  return suggestion;
}
