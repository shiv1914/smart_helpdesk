import Ticket from "../models/Ticket.js";
import AuditLog from "../models/AuditLog.js";
import { runTriage } from "../services/agentService.js";
import { v4 as uuidv4 } from "uuid";



export async function createTicket(req, res) {
  const { title, description, category } = req.body;
  const ticket = await Ticket.create({
    title, description, category,
    createdBy: req.user.id
  });

  await AuditLog.create({
    ticketId: ticket._id,
    traceId: uuidv4(),
    actor: "user",
    action: "TICKET_CREATED",
    meta: { title },
  });

  // Kick off triage (async)
  runTriage(ticket._id);

  res.status(201).json(ticket);
}

export async function getTickets(req, res) {
  const filter = req.user.role === "user" ? { createdBy: req.user.id } : {};
  const tickets = await Ticket.find(filter).populate("agentSuggestionId");
  res.json(tickets);
}

export async function getTicket(req, res) {
  const ticket = await Ticket.findById(req.params.id).populate("agentSuggestionId");
  res.json(ticket);
}

export async function replyTicket(req, res) {
  const { reply } = req.body;
  const ticket = await Ticket.findById(req.params.id);
  ticket.status = "resolved";
  await ticket.save();

  await AuditLog.create({
    ticketId: ticket._id,
    traceId: uuidv4(),
    actor: "agent",
    action: "REPLY_SENT",
    meta: { reply },
  });

  res.json(ticket);
}

export async function assignTicket(req, res) {
  const ticket = await Ticket.findById(req.params.id);
  ticket.assignee = req.user.id;
  ticket.status = "waiting_human";
  await ticket.save();

  await AuditLog.create({
    ticketId: ticket._id,
    traceId: uuidv4(),
    actor: "agent",
    action: "ASSIGNED_TO_HUMAN",
  });

  res.json(ticket);
}
