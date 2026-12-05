"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function ChatThreadActions({ id }: { id: string }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const reply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    await fetch(`/api/admin/chats/${id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
    setText("");
    setBusy(false);
    router.refresh();
  };
  const remove = async () => {
    setBusy(true);
    await fetch(`/api/admin/chats/${id}`, { method: "DELETE" });
    router.replace("/admin/chats");
    router.refresh();
  };

  return (
    <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
      <form className="chat-form" style={{ borderRadius: 18, border: "1px solid var(--line)" }} onSubmit={reply}>
        <label htmlFor="reply" className="sr-only">Reply</label>
        <input id="reply" value={text} onChange={(e) => setText(e.target.value)} placeholder="Reply to the visitor…" maxLength={2000} />
        <button disabled={busy || !text.trim()}>Send</button>
      </form>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className="btn btn-ghost" onClick={() => router.refresh()}>Refresh</button>
        {!confirming ? (
          <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)}>Delete chat</button>
        ) : (
          <>
            <span>Delete this chat and all its messages?</span>
            <button type="button" className="btn btn-danger" disabled={busy} onClick={remove}>Yes, delete</button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>Keep</button>
          </>
        )}
      </div>
    </div>
  );
}
