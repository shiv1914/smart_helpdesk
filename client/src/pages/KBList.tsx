import React, { useEffect, useState } from "react";
import api from "../api/client";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../store/useAuth";

type Article = {
  _id: string;
  title: string;
  body: string;
  tags: string[];
  status: "draft" | "published";
  updatedAt: string;
};

export default function KBList() {
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const role = useAuth((s) => s.role);
  const navigate = useNavigate();

  const search = async () => {
    const res = await api.get(`/kb`, { params: { query } });
    setArticles(res.data);
  };

  useEffect(() => {
    search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          className="border rounded p-2 w-full"
          placeholder="Search KB…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={search} className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
        {role === "admin" && (
          <button
            onClick={() => navigate("/kb/new")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            New Article
          </button>
        )}
      </div>

      <ul className="space-y-3">
        {articles.map((a) => (
          <li key={a._id} className="bg-white p-4 rounded shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{a.title}</div>
                <div className="text-xs text-gray-500">
                  {a.tags.join(", ")} • {a.status} • {new Date(a.updatedAt).toLocaleString()}
                </div>
              </div>
              {role === "admin" && (
                <Link
                  to={`/kb/${a._id}`}
                  className="text-blue-600 underline text-sm"
                >
                  Edit
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
