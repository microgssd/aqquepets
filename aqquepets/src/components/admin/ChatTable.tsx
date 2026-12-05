import Link from "next/link";
import type { SessionSummary } from "@/lib/chatStore";

export function ChatTable({ chats }: { chats: SessionSummary[] }) {
  if (!chats.length) return <p className="admin-empty">No chats yet.</p>;
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr><th>Location</th><th>IP</th><th>Last message</th><th>Msgs</th><th>Last active</th><th></th></tr></thead>
        <tbody>
          {chats.map((c) => (
            <tr key={c.session}>
              <td>{c.location}</td>
              <td className="mono">{c.ip}</td>
              <td className="clip">{c.lastText}</td>
              <td>{c.count}</td>
              <td>{new Date(c.lastAt).toLocaleString()}</td>
              <td><Link href={`/admin/chats/${c.session}`} className="link-arrow">Open →</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
