import { listSessions } from "@/lib/chatStore";
import { ChatTable } from "@/components/admin/ChatTable";

export default async function Chats() {
  const chats = await listSessions();
  return (
    <>
      <h1 className="admin-title">Live chats</h1>
      <p className="admin-lead">Every chat also arrives in Telegram. Open one to read, reply or delete it.</p>
      <ChatTable chats={chats} />
    </>
  );
}
