import { unstable_cache, revalidateTag } from "next/cache";
import { getDb } from "./db";
import { SITE } from "./site";

export type Settings = {
  email: string;
  /** USD price overrides by pet slug */
  prices: Record<string, number>;
  /** Offer ribbon text by pet slug. "" hides the ribbon for that pet. */
  offers: Record<string, string>;
  /** Ribbon text for pets with no per-pet value. "" = no ribbon. */
  defaultOffer: string;
};

export const DEFAULT_SETTINGS: Settings = {
  email: SITE.email,
  prices: {},
  offers: {},
  defaultOffer: "Holiday Offer",
};

async function load(): Promise<Settings> {
  const db = await getDb();
  if (!db) return DEFAULT_SETTINGS;
  const doc = await db.collection<{ _id: string } & Partial<Settings>>("settings").findOne({ _id: "site" });
  return {
    email: doc?.email || DEFAULT_SETTINGS.email,
    prices: doc?.prices || {},
    offers: doc?.offers || {},
    defaultOffer: doc?.defaultOffer ?? DEFAULT_SETTINGS.defaultOffer,
  };
}

export const getSettings = unstable_cache(load, ["site-settings"], { tags: ["settings"], revalidate: 3600 });

/** Uncached read for the admin panel. */
export const getSettingsFresh = load;

export async function saveSettings(patch: Partial<Settings>) {
  const db = await getDb();
  if (!db) throw new Error("MONGODB_URI is not set");
  await db.collection<{ _id: string }>("settings").updateOne({ _id: "site" }, { $set: patch }, { upsert: true });
  revalidateTag("settings");
}
