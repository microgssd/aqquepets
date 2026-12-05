import { NextRequest, NextResponse } from "next/server";
import { setWebhook } from "@/lib/telegram";

export const dynamic = "force-dynamic";

/** One-time: open /api/telegram/setup?key=<TELEGRAM_WEBHOOK_SECRET> after deploying. */
export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key");
  if (!process.env.TELEGRAM_WEBHOOK_SECRET || key !== process.env.TELEGRAM_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const url = `${req.nextUrl.origin}/api/telegram/webhook`;
  return NextResponse.json({ webhook: url, telegram: await setWebhook(url) });
}
