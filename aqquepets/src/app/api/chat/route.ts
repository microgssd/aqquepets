import { NextRequest, NextResponse } from "next/server";
import { addMessage, getMessages, touchSession } from "@/lib/chatStore";
import { repliesFromTelegram, sendToOwner, tagFor, telegramConfigured } from "@/lib/telegram";
import { hasDb } from "@/lib/db";
import { clientInfo } from "@/lib/request";

export const dynamic = "force-dynamic";

const SESSION_OK = /^[a-z0-9]{10}$/;
const lastSend = new Map<string, number>();

export async function GET(req: NextRequest) {
  const session = req.nextUrl.searchParams.get("session") || "";
  const after = Number(req.nextUrl.searchParams.get("after") || 0);
  if (!SESSION_OK.test(session)) return NextResponse.json({ messages: [] });
  const since = Number.isFinite(after) ? after : 0;
  let messages = await getMessages(session, since);
  // No database: replies live in Telegram, so read them from there on every check.
  if (!hasDb() && telegramConfigured()) {
    const replies = (await repliesFromTelegram(session).catch(() => [])).filter((m) => m.ts > since);
    messages = [...messages, ...replies].sort((a, b) => a.ts - b.ts);
  }
  return NextResponse.json({ messages }, { headers: { "cache-control": "no-store" } });
}

export async function POST(req: NextRequest) {
  let body: { session?: string; text?: string; page?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }

  const session = String(body.session || "");
  const text = String(body.text || "").trim().slice(0, 1000);
  const page = String(body.page || "/").slice(0, 200);
  if (!SESSION_OK.test(session) || !text) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  // Basic flood control per session.
  const now = Date.now();
  if (now - (lastSend.get(session) || 0) < 1500) return NextResponse.json({ error: "Slow down" }, { status: 429 });
  lastSend.set(session, now);

  const info = clientInfo(req);
  const { isNew } = await touchSession({ session, ip: info.ip, location: info.location, firstPage: page });
  const msg = { session, from: "visitor" as const, text, ts: now };
  await addMessage(msg);

  const header = isNew
    ? [
        `💬 New chat ${tagFor(session)}`,
        `📍 ${info.location}`,
        `🌐 IP: ${info.ip}`,
        info.map && `🗺 ${info.map}`,
        `🔗 Page: ${page}`,
        `🖥 ${info.ua.slice(0, 120)}`,
      ].filter(Boolean).join("\n")
    : `💬 ${tagFor(session)} · ${info.location} · ${info.ip}`;

  const delivered = await sendToOwner(`${header}\n\n${text}\n\n↩️ Reply to this message to answer.`);
  return NextResponse.json({ ok: true, ts: now, delivered });
}
