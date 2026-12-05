import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, getSession } from "@/lib/chatStore";
import { ChatThreadActions } from "@/components/admin/ChatThreadActions";

export default async function ChatThread({ params }: { params: { id: string } }) {
  const s = await getSession(params.id);
  if (!s) notFound();
  const msgs = await getMessages(params.id);
  return (
    <>
      <p><Link href="/admin/chats" className="link-arrow">← All chats</Link></p>
      <h1 className="admin-title">Chat #s_{s.session}</h1>
      <div className="admin-meta">
        <span><small>Location</small>{s.location}</span>
        <span><small>IP</small><span className="mono">{s.ip}</span></span>
        <span><small>Started on</small>{s.firstPage}</span>
        <span><small>Started</small>{new Date(s.createdAt).toLocaleString()}</span>
      </div>
      <div className="admin-thread">
        {msgs.map((m) => (
          <div key={`${m.ts}-${m.from}`} className={`bubble ${m.from}`}>
            {m.text}
            <small className="bubble-time">{m.from === "agent" ? "You" : "Visitor"} · {new Date(m.ts).toLocaleString()}</small>
          </div>
        ))}
      </div>
      <ChatThreadActions id={s.session} />
    </>
  );
}
