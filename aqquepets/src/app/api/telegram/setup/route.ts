import { NextRequest, NextResponse } from "next/server";
import { deleteWebhook, getWebhookInfo, secretIsValid, setWebhook, telegramConfigured } from "@/lib/telegram";
import { hasDb } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * Open once after deploying (and again after changing the domain or secret):
 *   /api/telegram/setup?key=<TELEGRAM_WEBHOOK_SECRET>
 * Add &check=1 to only see the current status without changing anything.
 *
 * With MONGODB_URI   → webhook mode (Telegram pushes replies to /api/telegram/webhook).
 * Without MONGODB_URI → direct mode (webhook removed; replies are read from Telegram when the visitor's chat checks).
 */
export async function GET(req: NextRequest) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const key = req.nextUrl.searchParams.get("key");
  if (!secret || key !== secret) {
    return NextResponse.json({ ok: false, problem: "The key in the link doesn't match TELEGRAM_WEBHOOK_SECRET." }, { status: 401 });
  }

  const problems: string[] = [];
  if (!telegramConfigured()) problems.push("TELEGRAM_BOT_TOKEN or TELEGRAM_OWNER_CHAT_ID is missing.");
  if (!secretIsValid(secret)) problems.push("TELEGRAM_WEBHOOK_SECRET may only contain letters, numbers, _ and -. Change it, redeploy and open this link again.");
  if (problems.length) return NextResponse.json({ ok: false, problems });

  const mode = hasDb() ? "webhook (MongoDB)" : "direct (no database)";
  const url = `${req.nextUrl.origin}/api/telegram/webhook`;

  if (!req.nextUrl.searchParams.get("check")) {
    const r = hasDb() ? await setWebhook(url) : await deleteWebhook();
    if (!r.ok) return NextResponse.json({ ok: false, mode, problem: `Telegram said: ${r.description}` });
  }

  const info = (await getWebhookInfo()).result;
  const lastError = info?.last_error_message
    ? `${info.last_error_message} (${new Date((info.last_error_date || 0) * 1000).toISOString()})`
    : null;

  const hints: string[] = [];
  if (hasDb() && info?.url !== url) hints.push("Webhook isn't pointing at this site. Open this link without &check=1 to fix it.");
  if (!hasDb() && info?.url) hints.push("A webhook is still set, so direct mode can't read replies. Open this link without &check=1.");
  if (lastError?.includes("401")) hints.push("Telegram is being refused: if Vercel Deployment Protection is on, use your production domain or turn protection off for it.");

  return NextResponse.json({
    ok: hints.length === 0,
    mode,
    webhook: info?.url || "(none)",
    pendingUpdates: info?.pending_update_count ?? 0,
    lastError,
    hints,
    howToReply: "In Telegram, use Reply on the visitor's message (swipe left on it), or send: /r <chat id> your message",
  });
}
