import { NextRequest } from "next/server";

/** Visitor IP and approximate location from Vercel's edge headers. */
export function clientInfo(req: NextRequest) {
  const h = req.headers;
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  const dec = (v: string | null) => {
    try { return v ? decodeURIComponent(v) : ""; } catch { return v || ""; }
  };
  const city = dec(h.get("x-vercel-ip-city"));
  const region = dec(h.get("x-vercel-ip-country-region"));
  const country = dec(h.get("x-vercel-ip-country"));
  const lat = h.get("x-vercel-ip-latitude");
  const lon = h.get("x-vercel-ip-longitude");
  const location = [city, region, country].filter(Boolean).join(", ") || "unknown";
  const map = lat && lon ? `https://maps.google.com/?q=${lat},${lon}` : "";
  return { ip, location, map, ua: h.get("user-agent") || "" };
}
