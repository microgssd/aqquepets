const API_BASE = process.env.TELEGRAM_API_BASE || "https://api.telegram.org"; // override only for testing
const api = (method: string) => `${API_BASE}/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`;

export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_OWNER_CHAT_ID);

async function call<T = unknown>(method: string, body: object = {}): Promise<{ ok: boolean; result?: T; description?: string }> {
  const res = await fetch(api(method), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  return res.json().catch(() => ({ ok: false, description: `HTTP ${res.status}` }));
}

/** Plain-text message (no parse_mode), so visitor text can never inject formatting or links. */
export async function sendToOwner(text: string) {
  if (!telegramConfigured()) return false;
  const r = await call("sendMessage", { chat_id: process.env.TELEGRAM_OWNER_CHAT_ID, text, disable_web_page_preview: true });
  return r.ok;
}

/** Telegram only accepts A–Z, a–z, 0–9, _ and - in the webhook secret (1–256 chars). */
export const secretIsValid = (s?: string) => Boolean(s && /^[A-Za-z0-9_-]{1,256}$/.test(s));

export const setWebhook = (url: string) =>
  call("setWebhook", { url, secret_token: process.env.TELEGRAM_WEBHOOK_SECRET, allowed_updates: ["message"], drop_pending_updates: false });

export const deleteWebhook = () => call("deleteWebhook", { drop_pending_updates: false });

export type WebhookInfo = { url: string; pending_update_count: number; last_error_date?: number; last_error_message?: string };
export const getWebhookInfo = () => call<WebhookInfo>("getWebhookInfo");

export type TgMessage = {
  message_id: number;
  date: number;
  chat?: { id: number };
  text?: string;
  reply_to_message?: { text?: string };
};
type TgUpdate = { update_id: number; message?: TgMessage };

export const getUpdates = (offset?: number) =>
  call<TgUpdate[]>("getUpdates", { offset, timeout: 0, limit: 100, allowed_updates: ["message"] });

export const SESSION_RE = /#s_([a-z0-9]{10})\b/;
export const tagFor = (session: string) => `#s_${session}`;

/** Works out which visitor chat an owner message answers. Null if it isn't an answer. */
export function parseOwnerReply(m?: TgMessage): { session: string; text: string } | null {
  if (!m?.text || String(m.chat?.id) !== String(process.env.TELEGRAM_OWNER_CHAT_ID)) return null;
  const text = m.text.trim();
  const cmd = text.match(/^\/r\s+#?(?:s_)?([a-z0-9]{10})\s+([\s\S]+)/);
  if (cmd) return { session: cmd[1], text: cmd[2].trim().slice(0, 2000) };
  const session = m.reply_to_message?.text?.match(SESSION_RE)?.[1];
  return session ? { session, text: text.slice(0, 2000) } : null;
}


export async function repliesFromTelegram(session: string) {
  const r = await getUpdates();
  if (!r.ok || !r.result) return [];
  const updates = r.result;

  // Telegram keeps unconfirmed updates for 24 h but returns at most 100. When the queue is full,
  // confirm (drop) the ones older than 6 hours so new replies keep showing up.
  if (updates.length >= 100) {
    const cutoff = Date.now() / 1000 - 6 * 3600;
    const old = updates.filter((u) => (u.message?.date || 0) < cutoff);
    if (old.length) await getUpdates(old[old.length - 1].update_id + 1);
  }

  return updates
    .map((u) => ({ u, reply: parseOwnerReply(u.message) }))
    .filter((x) => x.reply?.session === session)
    .map(({ u, reply }) => ({
      session,
      from: "agent" as const,
      text: reply!.text,
      // Telegram dates are in seconds; add the message id so two replies in one second stay distinct.
      ts: (u.message!.date * 1000) + (u.message!.message_id % 1000),
    }));
}
