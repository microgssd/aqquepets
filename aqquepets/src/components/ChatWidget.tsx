"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { IconChat } from "./Icons";

type Msg = { from: "visitor" | "agent"; text: string; ts: number };
const OPEN_EVENT = "aqq:open-chat";
const KEY = "aqq-chat-session";

function newId() {
  const a = "abcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return Array.from(bytes, (b) => a[b % a.length]).join("");
}

export function openChat(prefill?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { prefill } }));
}

export function ChatAboutButton({ petName }: { petName: string }) {
  return (
    <button type="button" className="btn btn-primary" onClick={() => openChat(`Hi! I'm interested in ${petName}. Is ${petName} still available?`)}>
      <IconChat size={20} /> Chat about {petName}
    </button>
  );
}

export function OpenChatButton() {
  return <button type="button" className="btn btn-primary" onClick={() => openChat()}>Open live chat</button>;
}

export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const lastTs = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let id = "";
    try { id = localStorage.getItem(KEY) || ""; } catch {}
    if (!/^[a-z0-9]{10}$/.test(id)) {
      id = newId();
      try { localStorage.setItem(KEY, id); } catch {}
    }
    setSession(id);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const prefill = (e as CustomEvent<{ prefill?: string }>).detail?.prefill;
      setOpen(true);
      if (prefill) setText(prefill);
      setTimeout(() => inputRef.current?.focus(), 50);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const poll = useCallback(async () => {
    if (!session) return;
    try {
      const r = await fetch(`/api/chat?session=${session}&after=${Math.max(0, lastTs.current - 2000)}`, { cache: "no-store" });
      const { messages } = (await r.json()) as { messages: Msg[] };
      if (messages?.length) {
        // Track only replies, so a visitor message sent meanwhile can never hide a reply.
        const agentTs = messages.filter((m) => m.from === "agent").map((m) => m.ts);
        if (agentTs.length) lastTs.current = Math.max(lastTs.current, ...agentTs);
        setMsgs((prev) => {
          const seen = new Set(prev.map((m) => `${m.ts}-${m.from}`));
          return [...prev, ...messages.filter((m) => !seen.has(`${m.ts}-${m.from}`))];
        });
      }
    } catch {}
  }, [session]);

  useEffect(() => {
    if (!open || !session) return;
    poll();
    const t = setInterval(poll, 3000);
    return () => clearInterval(t);
  }, [open, session, poll]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [msgs, open]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t || sending) return;
    setSending(true);
    setError("");
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ session, text: t, page: pathname }),
      });
      if (!r.ok) throw new Error();
      const { ts } = (await r.json()) as { ts: number };
      // Show the visitor's message straight away (same key as the server copy, so no duplicates).
      setMsgs((prev) => (prev.some((m) => m.ts === ts && m.from === "visitor") ? prev : [...prev, { from: "visitor", text: t, ts }]));
      setText("");
      await poll();
    } catch {
      setError("Message not sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Live chat">
          <div className="chat-head">
            <span className="chat-dot" aria-hidden="true" />
            <span><b>aqquepets team</b><small>Usually replies in a few minutes</small></span>
            <button type="button" className="chat-close" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </div>
          <div className="chat-body" ref={bodyRef} aria-live="polite">
            <div className="bubble agent">Hi there! 👋 Ask us anything about our puppies, kittens or albino pythons, or the 6-month guarantee.</div>
            {msgs.map((m) => (
              <div key={`${m.ts}-${m.from}`} className={`bubble ${m.from}`}>{m.text}</div>
            ))}
            {error && <div className="bubble agent" style={{ color: "#8f3f1e" }}>{error}</div>}
          </div>
          <form className="chat-form" onSubmit={send}>
            <label htmlFor="chat-input" className="sr-only">Your message</label>
            <input id="chat-input" ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message…" maxLength={1000} autoComplete="off" />
            <button type="submit" disabled={sending || !text.trim()}>Send</button>
          </form>
        </div>
      )}
      <button type="button" className="chat-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="chat-dot" aria-hidden="true" /> {open ? "Close chat" : "Chat with us"}
      </button>
    </>
  );
}
