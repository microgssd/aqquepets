import { ObjectId } from "mongodb";
import { getDb } from "./db";

export type ContactMessage = {
  _id?: ObjectId;
  name: string;
  email: string;
  phone: string;
  pet: string;
  message: string;
  ip: string;
  location: string;
  ts: number;
  read: boolean;
};

const col = async () => (await getDb())?.collection<ContactMessage>("contact_messages") ?? null;

export async function addContact(m: Omit<ContactMessage, "_id">) {
  const c = await col();
  if (!c) throw new Error("MONGODB_URI is not set");
  await c.insertOne({ ...m });
}

export async function recentFromIp(ip: string, windowMs: number) {
  const c = await col();
  if (!c) return 0;
  return c.countDocuments({ ip, ts: { $gt: Date.now() - windowMs } });
}

export async function listContacts() {
  const c = await col();
  if (!c) return [];
  const rows = await c.find({}).sort({ ts: -1 }).limit(500).toArray();
  return rows.map((r) => ({ ...r, _id: String(r._id) }));
}

export async function setContactRead(id: string, read: boolean) {
  const c = await col();
  if (c && ObjectId.isValid(id)) await c.updateOne({ _id: new ObjectId(id) }, { $set: { read } });
}

export async function deleteContact(id: string) {
  const c = await col();
  if (c && ObjectId.isValid(id)) await c.deleteOne({ _id: new ObjectId(id) });
}

export async function unreadCount() {
  const c = await col();
  return c ? c.countDocuments({ read: false }) : 0;
}
