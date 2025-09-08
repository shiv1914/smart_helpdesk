import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/client";
import useAuth from "../store/useAuth";

type Article = {
  _id: string;
  title: string;
  body: string;
  tags: string[];
  status: "draft" | "published";
};

export default function KBEditor() {
  const { id } = useParams<{ id: string }>();
  const role = useAuth((s) => s.role);
  const navigate = useNavigate();

  const [form, setForm] = useState<Article>({
    title: "",
    body: "",
    tags: [],
    status: "draft",
  });

  useEffect(() => {
    if (!id) return;
    // Admin-only page; server will also enforce
    api.get(`/kb`, { params: { query: "" } }).then((res) => {
      const existing = (res.data as Article[]).find((a: Article) => a._id === id);
      if (existing) {
        setForm({
          title: existing.title,
          body: existing.body,
          tags: existing.tags,
          status: existing.status,
        });
      }
    });
  }, [id]);

  if (role !== "admin") {
    return <div className="text-red-600">Forbidden (admin only)</div>;
  }

  const save = async () => {
    if (id) {
      await api.put(`/kb/${id}`, form);
    } else {
      await api.post(`/kb`, form);
    }
    navigate("/kb");
  };

  const remove = async () => {
    if (!id) return;
    await api.delete(`/kb/${id}`);
    navigate("/kb");
  };

  return (
    <div className="bg-white p-4 rounded shadow max-w-3xl">
      <h1 className="text-xl font-semibold mb-4">{id ? "Edit" : "New"} Article</h1>

      <div className="space-y-3">
        <input
          className="border rounded p-2 w-full"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="border rounded p-2 w-full min-h-[220px]"
          placeholder="Body (markdown/plain)"
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
        />
        <input
          className="border rounded p-2 w-full"
          placeholder="Tags (comma separated)"
          value={form.tags.join(", ")}
          onChange={(e) =>
            setForm({ ...form, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })
          }
        />
        <div className="flex items-center gap-3">
          <label>Status</label>
          <select
            className="border rounded p-2"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as any })}
          >
            <option value="draft">draft</option>
            <option value="published">published</option>
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button onClick={save} className="bg-blue-600 text-white px-4 py-2 rounded">
            Save
          </button>
          {id && (
            <button onClick={remove} className="bg-red-600 text-white px-4 py-2 rounded">
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
