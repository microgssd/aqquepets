# aqquepets

Next.js 14 (App Router) site for puppies, kittens and albino pythons, with a 6-month health guarantee, 27 pet detail pages, Telegram live chat, a spam-protected contact form and an admin panel.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values (chat works in memory without them)
npm run dev
```

## Deploy to Vercel

1. Push this folder to GitHub, then import it in Vercel (framework: Next.js).
2. Add the environment variables from `.env.example` in **Project → Settings → Environment Variables**.
3. Deploy.

## Telegram live chat setup

1. In Telegram, message **@BotFather** → `/newbot` → copy the token into `TELEGRAM_BOT_TOKEN`.
2. Send any message to your new bot, then open
   `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `message.chat.id` into `TELEGRAM_OWNER_CHAT_ID`.
3. Set `TELEGRAM_WEBHOOK_SECRET` to a long random string.
4. Add `MONGODB_URI` (MongoDB Atlas). Vercel runs many server instances, so chat replies need a shared store.
5. After deploying, open once:
   `https://<your-domain>/api/telegram/setup?key=<TELEGRAM_WEBHOOK_SECRET>`

**How it works**

- A visitor's first message arrives in Telegram with a chat tag (`#s_xxxxxxxxxx`), their IP, approximate city/region/country (Vercel geo headers), a map link, the page they were on and their browser.
- **Reply to that message** in Telegram (swipe left) and your answer appears in the visitor's chat window within ~3 seconds.
- You can also answer with `/r <chat id> your message`.
- Only messages from `TELEGRAM_OWNER_CHAT_ID` are accepted, and the webhook checks Telegram's secret header.
- The chat panel and `/privacy` tell visitors that IP and approximate location are logged.

## Admin panel — `/admin`

Set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` (and `MONGODB_URI` so changes are saved), then go to `/admin/login`.

- **Pets & prices** – change each pet's USD price (CAD updates automatically) and its offer ribbon text. A default ribbon applies to every pet without its own text.
- **Live chats** – every conversation, with the visitor's location, IP and the page they started on. Open one to read it, reply (the reply appears in the visitor's chat window), or delete it.
- **Contact form** – every submission with name, email, phone, the pet they're interested in, location and IP. Mark read or unread, or delete.
- **Settings** – the public contact email shown in the footer, contact page and privacy page.

The site updates within a few seconds of saving. Login is locked for 15 minutes after 5 wrong passwords, and sessions last 12 hours.

## Contact form spam protection

- Hidden honeypot field (bots fill it in, people never see it)
- Signed time-trap token (rejects anything sent in under 3 seconds or after 2 hours)
- Limit of 3 messages per IP address every 10 minutes
- Rejects messages with more than one link or common spam phrases
- Optional Cloudflare Turnstile: add `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`

Each submission is saved to MongoDB and also sent to your Telegram.

## Editing content

| What | Where |
| --- | --- |
| Pets (name, breed, default price, facts, breed popularity, photo) | `src/lib/pets.ts` |
| Prices (USD) and CAD rate | `price` and `CAD_PER_USD` in `src/lib/pets.ts` |
| Homepage reviews (empty for now) | `src/lib/reviews.ts` |
| Guarantee terms | `src/app/guarantee/page.tsx` |
| Default email | `src/lib/site.ts` (change it live in Admin → Settings) |
| Photos | `public/pets/` |
| Hero video | `public/hero/puppy-hero.*` (WebM + MP4 + poster, seamless 7 s loop) |

## Demo mode

Every pet in `pets.ts` has `sample: true`, because the photos are AI-generated samples. While any sample pet exists:

- a "Demo site" banner shows at the top;
- photos show a small "Sample photo" label;
- pages are set to `noindex`.

Replace them with real pets and photos, set `sample: false`, and the banner, badges and `noindex` go away automatically.

## Reviews

The homepage reviews section has two rows that scroll in opposite directions. It shows an empty state until real reviews from verified buyers are added to `REVIEWS` in `src/lib/reviews.ts`.

## Breed popularity

Each pet page shows a breed popularity note taken from the AKC 2025 dog rankings and the CFA 2026 cat rankings. Mixed breeds, colour patterns and pythons get a breed fact instead of a ranking.
