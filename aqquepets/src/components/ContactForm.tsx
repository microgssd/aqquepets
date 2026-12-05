"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";

declare global {
  interface Window { turnstile?: { reset: (el?: HTMLElement) => void } }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm({ petOptions }: { petOptions: string[] }) {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const loadToken = () =>
    fetch("/api/contact", { cache: "no-store" }).then((r) => r.json()).then((d) => setToken(d.token)).catch(() => {});

  useEffect(() => { loadToken(); }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    payload.token = token;
    payload.turnstile = String(fd.get("cf-turnstile-response") || "");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Something went wrong. Please try again.");
      setStatus("sent");
      formRef.current?.reset();
    } catch (err) {
      setStatus("error");
      setError((err as Error).message);
      loadToken();
      window.turnstile?.reset();
    }
  };

  if (status === "sent") {
    return (
      <div className="form-card form-success" role="status">
        <h3>Thank you — message received!</h3>
        <p>We'll get back to you by email as soon as we can. For a quicker answer, open the live chat.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form-card" onSubmit={submit} noValidate={false}>
      {SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
      <h2 style={{ fontSize: 30 }}>Send us a message</h2>
      <div className="form-grid">
        <label>Your name<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
        <label>Phone <span className="opt">(optional)</span><input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
        <label>Interested in
          <select name="pet" defaultValue="">
            <option value="">Not sure yet</option>
            {petOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label>Message<textarea name="message" required minLength={10} maxLength={2000} rows={6} /></label>

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {SITE_KEY && <div className="cf-turnstile" data-sitekey={SITE_KEY} />}
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={status === "sending" || !token}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
