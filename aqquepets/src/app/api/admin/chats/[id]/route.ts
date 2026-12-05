import { NextRequest, NextResponse } from "next/server";
import { addMessage, deleteSession, sessionExists } from "@/lib/chatStore";

export const dynamic = "force-dynamic";

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  await deleteSession(params.id);
  return NextResponse.json({ ok: true });
}

/** Reply to a visitor from the admin panel. */
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { text } = (await req.json().catch(() => ({}))) as { text?: string };
  const t = String(text || "").trim().slice(0, 2000);
  if (!t) return NextResponse.json({ error: "Empty message" }, { status: 400 });
  if (!(await sessionExists(params.id))) return NextResponse.json({ error: "Chat not found" }, { status: 404 });
  await addMessage({ session: params.id, from: "agent", text: t, ts: Date.now() });
  return NextResponse.json({ ok: true });
}
