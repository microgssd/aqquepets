// Web Crypto only, so this runs in middleware (edge) and in route handlers.
const enc = new TextEncoder();
export const ADMIN_COOKIE = "aqq_admin";
const MAX_AGE_S = 60 * 60 * 12; // 12 hours

async function hmac(data: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

const secret = () => process.env.ADMIN_SESSION_SECRET || "";

export async function checkPassword(input: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || !secret()) return false;
  return safeEqual(await hmac(input, secret()), await hmac(pw, secret()));
}

export async function createSessionToken() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_S;
  return { token: `${exp}.${await hmac(`admin.${exp}`, secret())}`, maxAge: MAX_AGE_S };
}

export async function verifySessionToken(token?: string) {
  if (!token || !secret()) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return safeEqual(sig, await hmac(`admin.${exp}`, secret()));
}

/** Signed timestamp used by the contact form's time-trap. */
export async function signFormToken() {
  const ts = Date.now();
  return `${ts}.${await hmac(`form.${ts}`, process.env.ADMIN_SESSION_SECRET || "form-secret")}`;
}

export async function verifyFormToken(token: string, minMs = 3000, maxMs = 2 * 60 * 60 * 1000) {
  const [ts, sig] = String(token || "").split(".");
  const age = Date.now() - Number(ts);
  if (!ts || !sig || !(age >= minMs && age <= maxMs)) return false;
  return safeEqual(sig, await hmac(`form.${ts}`, process.env.ADMIN_SESSION_SECRET || "form-secret"));
}
