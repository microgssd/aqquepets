import { NextRequest, NextResponse } from "next/server";
import { saveSettings, Settings } from "@/lib/settings";
import { PETS } from "@/lib/pets";

export const dynamic = "force-dynamic";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export async function PUT(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as Partial<Settings>;
  const patch: Partial<Settings> = {};

  if (body.email !== undefined) {
    const email = String(body.email).trim();
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    patch.email = email;
  }
  if (body.prices) {
    const prices: Record<string, number> = {};
    for (const p of PETS) {
      const v = Number(body.prices[p.slug]);
      if (!Number.isFinite(v) || v < 1 || v > 100000) return NextResponse.json({ error: `Check the price for ${p.name}.` }, { status: 400 });
      prices[p.slug] = Math.round(v);
    }
    patch.prices = prices;
  }
  if (body.offers) {
    const offers: Record<string, string> = {};
    for (const p of PETS) offers[p.slug] = String(body.offers[p.slug] ?? "").trim().slice(0, 24);
    patch.offers = offers;
  }
  if (body.defaultOffer !== undefined) patch.defaultOffer = String(body.defaultOffer).trim().slice(0, 24);

  try {
    await saveSettings(patch);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
