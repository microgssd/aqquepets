import { NextRequest, NextResponse } from "next/server";
import { signFormToken, verifyFormToken } from "@/lib/auth";
import { addContact, recentFromIp } from "@/lib/contactStore";
import { clientInfo } from "@/lib/request";
import { sendToOwner } from "@/lib/telegram";
import { hasDb } from "@/lib/db";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
const LINK_RE = /(https?:\/\/|www\.)/gi;
const SPAM_WORDS = /\b(viagra|casino|crypto ?invest|seo services|backlinks?|loan offer|bitcoin)\b/i;

/** Gives the form a signed timestamp (time-trap). */
export async function GET() {
  return NextResponse.json({ token: await signFormToken() }, { headers: { "cache-control": "no-store" } });
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile is optional
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const str = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const name = str("name", 80);
  const email = str("email", 200);
  const phone = str("phone", 30);
  const pet = str("pet", 80);
  const message = str("message", 2000);
  const info = clientInfo(req);

  // 1. Honeypot: a hidden field real people never fill in. Pretend success so bots learn nothing.
  if (str("company", 200)) return NextResponse.json({ ok: true });

  // 2. Time-trap: signed token must be 3 s – 2 h old.
  if (!(await verifyFormToken(str("token", 200)))) {
    return NextResponse.json({ error: "Please wait a few seconds and try again." }, { status: 400 });
  }

  // 3. Validation.
  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (phone && !/^[+()\d\s-]{6,30}$/.test(phone)) return NextResponse.json({ error: "Please check your phone number." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Please write a little more in your message." }, { status: 400 });

  // 4. Content checks: too many links or obvious spam phrases.
  if ((message.match(LINK_RE) || []).length > 1 || SPAM_WORDS.test(message) || LINK_RE.test(name)) {
    return NextResponse.json({ error: "Your message looks like spam. Please remove links and try again." }, { status: 400 });
  }

  // 5. Optional Cloudflare Turnstile.
  if (!(await verifyTurnstile(str("turnstile", 2048), info.ip))) {
    return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 400 });
  }

  if (!hasDb()) return NextResponse.json({ error: "The form isn't configured yet. Please use live chat." }, { status: 503 });

  // 6. Rate limit: 3 messages per IP per 10 minutes.
  if ((await recentFromIp(info.ip, 10 * 60 * 1000)) >= 3) {
    return NextResponse.json({ error: "You've sent a few messages already. Please try again later." }, { status: 429 });
  }

  await addContact({ name, email, phone, pet, message, ip: info.ip, location: info.location, ts: Date.now(), read: false });

  await sendToOwner(
    [
      "📨 New contact form message",
      `👤 ${name}`,
      `✉️ ${email}`,
      phone && `📞 ${phone}`,
      pet && `🐾 Interested in: ${pet}`,
      `📍 ${info.location}`,
      `🌐 IP: ${info.ip}`,
      `\n${message}`,
    ].filter((l): l is string => Boolean(l)).join("\n"),
  ).catch(() => false);

  return NextResponse.json({ ok: true });
}
