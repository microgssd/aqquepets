"use client";
import { useState } from "react";
import Image from "next/image";

type Row = { slug: string; name: string; breed: string; species: string; image: string; price: number; offer: string };

export function PetsForm({ rows, defaultOffer, rate }: { rows: Row[]; defaultOffer: string; rate: number }) {
  const [prices, setPrices] = useState<Record<string, string>>(Object.fromEntries(rows.map((r) => [r.slug, String(r.price)])));
  const [offers, setOffers] = useState<Record<string, string>>(Object.fromEntries(rows.map((r) => [r.slug, r.offer])));
  const [def, setDef] = useState(defaultOffer);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const cad = (v: string) => (Number(v) > 0 ? `CA$${(Math.round((Number(v) * rate) / 10) * 10).toLocaleString("en-US")}` : "—");

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prices, offers, defaultOffer: def }),
    });
    const d = await r.json().catch(() => ({}));
    setBusy(false);
    setMsg(r.ok ? "Saved. The website updates within a few seconds." : d.error || "Couldn't save.");
  };

  const groups = ["puppy", "kitten", "python"];
  const titles: Record<string, string> = { puppy: "Puppies", kitten: "Kittens", python: "Albino pythons" };

  return (
    <form onSubmit={save}>
      <div className="form-card" style={{ marginBottom: 24 }}>
        <label>Default offer ribbon (shown on every pet without its own text; leave blank for none)
          <input value={def} maxLength={24} onChange={(e) => setDef(e.target.value)} placeholder="e.g. Holiday Offer" />
        </label>
      </div>
      {groups.map((g) => (
        <section key={g} style={{ marginBottom: 28 }}>
          <h2 className="admin-sub">{titles[g]}</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Pet</th><th>Price (USD)</th><th>CAD</th><th>Offer ribbon</th></tr></thead>
              <tbody>
                {rows.filter((r) => r.species === g).map((r) => (
                  <tr key={r.slug}>
                    <td><div style={{ display: "flex", alignItems: "center", gap: 12 }}><Image src={r.image} alt="" width={56} height={42} style={{ borderRadius: 8, objectFit: "cover" }} /><span><b>{r.name}</b><br /><small>{r.breed}</small></span></div></td>
                    <td>
                      <label className="sr-only" htmlFor={`p-${r.slug}`}>Price for {r.name}</label>
                      <input id={`p-${r.slug}`} className="admin-input" type="number" min={1} max={100000} step={1} required value={prices[r.slug]} onChange={(e) => setPrices({ ...prices, [r.slug]: e.target.value })} />
                    </td>
                    <td className="mono">{cad(prices[r.slug])}</td>
                    <td>
                      <label className="sr-only" htmlFor={`o-${r.slug}`}>Offer for {r.name}</label>
                      <input id={`o-${r.slug}`} className="admin-input" maxLength={24} value={offers[r.slug]} placeholder={def || "No ribbon"} onChange={(e) => setOffers({ ...offers, [r.slug]: e.target.value })} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <div className="admin-savebar">
        <span role="status">{msg}</span>
        <button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
      </div>
    </form>
  );
}
