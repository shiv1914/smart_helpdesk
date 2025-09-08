import React, { useEffect, useState } from "react";
import api from "../api/client";
import { Link } from "react-router-dom";
import TicketForm from "../components/TicketForm";
import Loading from "../components/Loading";

type Ticket = {
  _id: string;
  title: string;
  description: string;
  status: "open" | "triaged" | "waiting_human" | "resolved" | "closed";
  category: "billing" | "tech" | "shipping" | "other";
  createdAt: string;
  updatedAt: string;
};




export default function Tickets() {
  const [tickets, setTickets] = useState<Ticket[] | null>(null);

  const load = async () => {
    const res = await api.get("/tickets");
    setTickets(res.data);
  };

  useEffect(() => {
    load();
  }, []);
     

  if (!tickets) return <Loading />;

  return (
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-blue">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-semibold">My Tickets</h1>
        </div>
  
        <ul className="space-y-3 bg-blue">
          {tickets.map((t) => (
            <li key={t._id} className="bg-blue rounded p-4 shadow">
              <div className="flex items-center justify-between">
                <div>
                  <Link to={`/tickets/${t._id}`} className="font-semibold hover:underline">
                    {t.title}
                  </Link>
                  <div className="text-sm text-gray-600 mt-1 line-clamp-2">{t.description}</div>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded uppercase">{t.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-1">
        <TicketForm onCreated={load} />
      </div>
    </div>
  );
}
