import { MongoClient, Db } from "mongodb";

const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export const hasDb = () => Boolean(process.env.MONGODB_URI);

/** Shared MongoDB connection, or null when MONGODB_URI isn't set. */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (!g._mongo) g._mongo = new MongoClient(uri).connect();
  return (await g._mongo).db(process.env.MONGODB_DB || "aqquepets");
}
