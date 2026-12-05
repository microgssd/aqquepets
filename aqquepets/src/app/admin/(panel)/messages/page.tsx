import { listContacts } from "@/lib/contactStore";
import { MessageActions } from "@/components/admin/MessageActions";

export default async function Messages() {
  const items = await listContacts();
  return (
    <>
      <h1 className="admin-title">Contact form</h1>
      <p className="admin-lead">{items.filter((m) => !m.read).length} unread · {items.length} total</p>
      {!items.length && <p className="admin-empty">No messages yet.</p>}
      <div style={{ display: "grid", gap: 14 }}>
        {items.map((m) => (
          <article key={m._id} className={`admin-msg ${m.read ? "" : "unread"}`}>
            <header>
              <div>
                <b>{m.name}</b> · <a href={`mailto:${m.email}`}>{m.email}</a>{m.phone && <> · <a href={`tel:${m.phone}`}>{m.phone}</a></>}
                <div className="admin-msg-meta">
                  {new Date(m.ts).toLocaleString()} · {m.location} · <span className="mono">{m.ip}</span>
                  {m.pet && <> · Interested in <b>{m.pet}</b></>}
                </div>
              </div>
              <MessageActions id={m._id} read={m.read} />
            </header>
            <p style={{ whiteSpace: "pre-wrap" }}>{m.message}</p>
          </article>
        ))}
      </div>
    </>
  );
}
