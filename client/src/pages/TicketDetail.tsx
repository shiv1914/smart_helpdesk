import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";
import Loading from "../components/Loading";
import useAuth from "../store/useAuth";

type Suggestion = {
  _id: string;
  predictedCategory: string;
  articleIds: string[];
  draftReply: string;
  confidence: number;
  autoClosed: boolean;
  createdAt: string;
};

type Ticket = {
  _id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  agentSuggestionId?: Suggestion;
  createdAt: string;
  updatedAt: string;
};

type Audit = {
  _id: string;
  action: string;
  actor: string;
  timestamp: string;
  traceId: string;
};

export default function TicketDetail() {
  const { id } = useParams<{ id: string }>();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [audit, setAudit] = useState<Audit[] | null>(null);
  const [reply, setReply] = useState("");
  const role = useAuth((s) => s.role);

  const load = async () => {
    const [t, a] = await Promise.all([
      api.get(`/tickets/${id}`),
      api.get(`/audit/${id}`),
    ]);
    setTicket(t.data);
    setAudit(a.data);
  };

  const sendReply = async () => {
    if (!id) return;
    await api.post(`/tickets/${id}/reply`, { reply });
    await load();
    setReply("");
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!ticket || !audit) return <Loading />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white p-4 rounded shadow">
          <h1 className="text-xl font-semibold">{ticket.title}</h1>
          <div className="text-sm text-gray-500 mt-1">
            Status: <span className="uppercase">{ticket.status}</span>
          </div>
          <p className="mt-3 whitespace-pre-wrap">{ticket.description}</p>
        </div>

        {ticket.agentSuggestionId && (
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold">AI Draft</h2>
            <p className="mt-2 whitespace-pre-wrap">{ticket.agentSuggestionId.draftReply}</p>
            <div className="text-xs text-gray-500 mt-2">
              Category: {ticket.agentSuggestionId.predictedCategory} •
              Confidence: {ticket.agentSuggestionId.confidence.toFixed(2)} •
              Auto-closed: {ticket.agentSuggestionId.autoClosed ? "Yes" : "No"}
            </div>
          </div>
        )}

        {(role === "agent" || role === "admin") && (
          <div className="bg-white p-4 rounded shadow space-y-3">
            <h3 className="font-semibold">Reply as {role}</h3>
            <textarea
              className="border rounded p-2 w-full min-h-[120px]"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Edit or write a reply…"
            />
            <button onClick={sendReply} className="bg-green-600 text-white px-4 py-2 rounded">
              Send reply & resolve
            </button>
          </div>
        )}
      </div>

      <div className="lg:col-span-1 bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Audit Timeline</h3>
        <ul className="space-y-2 text-sm">
          {audit.map((e) => (
            <li key={e._id} className="border-l-2 pl-2">
              <div className="font-mono text-xs opacity-70">{e.traceId.slice(0, 8)}</div>
              <div>
                <span className="uppercase text-xs">{e.actor}</span> — {e.action}
              </div>
              <div className="text-xs text-gray-500">{new Date(e.timestamp).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
