const api = (method: string) => `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`;

export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_OWNER_CHAT_ID);

/** Plain-text message (no parse_mode), so visitor text can never inject formatting or links. */
export async function sendToOwner(text: string) {
  if (!telegramConfigured()) return false;
  const res = await fetch(api("sendMessage"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: process.env.TELEGRAM_OWNER_CHAT_ID, text, disable_web_page_preview: true }),
  });
  return res.ok;
}

export async function setWebhook(url: string) {
  const res = await fetch(api("setWebhook"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ url, secret_token: process.env.TELEGRAM_WEBHOOK_SECRET, allowed_updates: ["message"] }),
  });
  return res.json();
}

export const SESSION_RE = /#s_([a-z0-9]{10})\b/;
export const tagFor = (session: string) => `#s_${session}`;
