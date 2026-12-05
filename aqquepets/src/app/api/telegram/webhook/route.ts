import { NextRequest, NextResponse } from "next/server";
import { addMessage, sessionExists } from "@/lib/chatStore";
import { parseOwnerReply, sendToOwner } from "@/lib/telegram";

export const dynamic = "force-dynamic";

/** Used when MONGODB_URI is set: Telegram pushes your replies here and they're stored in MongoDB. */
export async function POST(req: NextRequest) {
  // Telegram sends the secret we registered in setWebhook; reject anything else.
  if (req.headers.get("x-telegram-bot-api-secret-token") !== process.env.TELEGRAM_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const update = (await req.json().catch(() => ({}))) as { message?: Parameters<typeof parseOwnerReply>[0] };
  const m = update.message;
  if (!m?.text || String(m.chat?.id) !== String(process.env.TELEGRAM_OWNER_CHAT_ID)) return NextResponse.json({ ok: true });

  const reply = parseOwnerReply(m);
  if (!reply) {
    await sendToOwner("To answer a visitor, use Reply on their message (swipe left on it), or send:  /r <chat id> your message");
    return NextResponse.json({ ok: true });
  }
  if (!(await sessionExists(reply.session))) {
    await sendToOwner(`Couldn't find chat #s_${reply.session}. It may have been deleted in the admin panel.`);
    return NextResponse.json({ ok: true });
  }
  await addMessage({ session: reply.session, from: "agent", text: reply.text, ts: Date.now() });
  await sendToOwner(`✓ Sent to #s_${reply.session}`);
  return NextResponse.json({ ok: true });
}
