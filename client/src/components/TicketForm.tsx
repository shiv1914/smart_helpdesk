import React, { useState } from "react";
import api from "../api/client";

type Props = {
  onCreated?: () => void;
};

export default function TicketForm({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");
  const [category, setCategory] = useState<"billing" | "tech" | "shipping" | "other">("other");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/tickets", {
        title,
        description,
        category,
        attachments: attachmentUrl ? [attachmentUrl] : [],
      });
      setTitle("");
      setDesc("");
      setCategory("other");
      setAttachmentUrl("");
      onCreated?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-white rounded shadow p-4 space-y-3">
      <h3 className="font-semibold text-lg">Create Ticket</h3>
      <input
        className="border rounded p-2 w-full"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        className="border rounded p-2 w-full min-h-[120px]"
        placeholder="Describe the issue"
        value={description}
        onChange={(e) => setDesc(e.target.value)}
        required
      />
      <div className="flex gap-3">
        <label className="text-sm pt-2">Category</label>
        <select
          className="border rounded p-2"
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
        >
          <option value="billing">Billing</option>
          <option value="tech">Tech</option>
          <option value="shipping">Shipping</option>
          <option value="other">Other</option>
        </select>
      </div>
      <input
        className="border rounded p-2 w-full"
        placeholder="Attachment URL (optional)"
        value={attachmentUrl}
        onChange={(e) => setAttachmentUrl(e.target.value)}
      />
      <button
        disabled={submitting}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {submitting ? "Submitting..." : "Submit Ticket"}
      </button>
    </form>
  );
}
