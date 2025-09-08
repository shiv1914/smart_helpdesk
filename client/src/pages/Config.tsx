import React, { useEffect, useState } from "react";
import api from "../api/client";
import useAuth from "../store/useAuth";

type Config = {
  autoCloseEnabled: boolean;
  confidenceThreshold: number;
  slaHours: number;
};

export default function ConfigPage() {
  const role = useAuth((s) => s.role);
  const [cfg, setCfg] = useState<Config | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const res = await api.get("/config");
    setCfg(res.data ?? { autoCloseEnabled: true, confidenceThreshold: 0.78, slaHours: 24 });
  };

  const save = async () => {
    if (role !== "admin" || !cfg) return;
    setSaving(true);
    try {
      const res = await api.put("/config", cfg);
      setCfg(res.data);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!cfg) return <div>Loading…</div>;
  if (role !== "admin") return <div className="text-red-600">Forbidden (admin only)</div>;

  return (
    <div className="max-w-xl bg-white p-4 rounded shadow space-y-3">
      <h1 className="text-xl font-semibold">Agent Settings</h1>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={cfg.autoCloseEnabled}
          onChange={(e) => setCfg({ ...cfg, autoCloseEnabled: e.target.checked })}
        />
        Auto-close enabled
      </label>

      <div>
        <label className="block text-sm mb-1">Confidence threshold (0–1)</label>
        <input
          type="number"
          step="0.01"
          min={0}
          max={1}
          className="border rounded p-2 w-full"
          value={cfg.confidenceThreshold}
          onChange={(e) => setCfg({ ...cfg, confidenceThreshold: parseFloat(e.target.value) })}
        />
      </div>

      <div>
        <label className="block text-sm mb-1">SLA hours</label>
        <input
          type="number"
          min={1}
          className="border rounded p-2 w-full"
          value={cfg.slaHours}
          onChange={(e) => setCfg({ ...cfg, slaHours: parseInt(e.target.value || "0", 10) })}
        />
      </div>

      <button
        disabled={saving}
        onClick={save}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {saving ? "Saving…" : "Save"}
      </button>
    </div>
  );
}
