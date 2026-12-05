import { NextRequest, NextResponse } from "next/server";
import { addMessage, sessionExists } from "@/lib/chatStore";
import { SESSION_RE, sendToOwner } from "@/lib/telegram";

export const dynamic = "force-dynamic";

type TgMessage = { chat?: { id: number }; text?: string; reply_to_message?: { text?: string } };

export async function POST(req: NextRequest) {
  // Telegram sends the secret we registered in setWebhook; reject anything else.
  if (req.headers.get("x-telegram-bot-api-secret-token") !== process.env.TELEGRAM_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const update = (await req.json().catch(() => ({}))) as { message?: TgMessage };
  const m = update.message;
  if (!m?.text || String(m.chat?.id) !== String(process.env.TELEGRAM_OWNER_CHAT_ID)) return NextResponse.json({ ok: true });

  // Two ways to answer: reply to a chat message, or "/r <sessionId> your text".
  let session: string | undefined;
  let text = m.text.trim();
  const cmd = text.match(/^\/r\s+([a-z0-9]{10})\s+([\s\S]+)/);
  if (cmd) {
    session = cmd[1];
    text = cmd[2].trim();
  } else {
    session = m.reply_to_message?.text?.match(SESSION_RE)?.[1];
  }

  if (!session) {
    await sendToOwner("To answer a visitor, reply to their message (swipe left on it), or send:  /r <chat id> your message");
    return NextResponse.json({ ok: true });
  }
  if (!(await sessionExists(session))) {
    await sendToOwner(`Couldn't find chat #s_${session}.`);
    return NextResponse.json({ ok: true });
  }
  await addMessage({ session, from: "agent", text: text.slice(0, 2000), ts: Date.now() });
  return NextResponse.json({ ok: true });
}
