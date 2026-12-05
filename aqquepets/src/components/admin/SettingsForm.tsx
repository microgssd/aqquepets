"use client";
import { useState } from "react";

export function SettingsForm({ email }: { email: string }) {
  const [value, setValue] = useState(email);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const r = await fetch("/api/admin/settings", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: value }) });
    const d = await r.json().catch(() => ({}));
    setBusy(false);
    setMsg(r.ok ? "Saved. The new email shows across the site within a few seconds." : d.error || "Couldn't save.");
  };
  return (
    <form className="form-card" onSubmit={save} style={{ maxWidth: 560 }}>
      <label>Public contact email (footer, contact page, privacy page)
        <input type="email" required value={value} onChange={(e) => setValue(e.target.value)} />
      </label>
      {msg && <p role="status" style={{ color: "var(--forest)" }}>{msg}</p>}
      <button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save"}</button>
    </form>
  );
}
