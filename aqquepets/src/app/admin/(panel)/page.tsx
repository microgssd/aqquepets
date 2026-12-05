import Link from "next/link";
import { listSessions } from "@/lib/chatStore";
import { listContacts } from "@/lib/contactStore";
import { PETS } from "@/lib/pets";
import { ChatTable } from "@/components/admin/ChatTable";

export default async function Overview() {
  const [chats, contacts] = await Promise.all([listSessions(), listContacts()]);
  const unread = contacts.filter((c) => !c.read).length;
  const day = Date.now() - 86400000;
  return (
    <>
      <h1 className="admin-title">Overview</h1>
      <div className="admin-stats">
        <Link href="/admin/chats" className="admin-stat"><small>Live chats</small><b>{chats.length}</b><span>{chats.filter((c) => c.lastAt > day).length} active in last 24 h</span></Link>
        <Link href="/admin/messages" className="admin-stat"><small>Contact messages</small><b>{contacts.length}</b><span>{unread} unread</span></Link>
        <Link href="/admin/pets" className="admin-stat"><small>Pets listed</small><b>{PETS.length}</b><span>Edit prices &amp; offers</span></Link>
      </div>
      <h2 className="admin-sub">Latest chats</h2>
      <ChatTable chats={chats.slice(0, 5)} />
    </>
  );
}
