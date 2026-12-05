import { Collection } from "mongodb";
import { getDb } from "./db";

export type ChatMessage = {
  session: string;
  from: "visitor" | "agent";
  text: string;
  ts: number;
};

export type ChatSession = {
  session: string;
  ip: string;
  location: string;
  firstPage: string;
  createdAt: number;
  lastAt: number;
};

const g = globalThis as unknown as {
  _memMsgs?: ChatMessage[];
  _memSessions?: Map<string, ChatSession>;
};

async function collections(): Promise<{ msgs: Collection<ChatMessage>; sessions: Collection<ChatSession> } | null> {
  const db = await getDb();
  if (!db) return null;
  return { msgs: db.collection<ChatMessage>("chat_messages"), sessions: db.collection<ChatSession>("chat_sessions") };
}

// In-memory fallback: fine for local dev, NOT reliable on Vercel (instances don't share memory).
const mem = () => {
  g._memMsgs ??= [];
  g._memSessions ??= new Map();
  return { msgs: g._memMsgs, sessions: g._memSessions };
};

export async function addMessage(m: ChatMessage) {
  const c = await collections();
  if (c) await c.msgs.insertOne({ ...m });
  else mem().msgs.push(m);
}

export async function getMessages(session: string, after = 0): Promise<ChatMessage[]> {
  const c = await collections();
  if (c) {
    const rows = await c.msgs.find({ session, ts: { $gt: after } }, { projection: { _id: 0 } }).sort({ ts: 1 }).limit(200).toArray();
    return rows as ChatMessage[];
  }
  return mem().msgs.filter((m) => m.session === session && m.ts > after);
}

/** Returns the session, creating it on the first message. `isNew` tells the caller to send the full intro to Telegram. */
export async function touchSession(s: Omit<ChatSession, "createdAt" | "lastAt">): Promise<{ isNew: boolean }> {
  const now = Date.now();
  const c = await collections();
  if (c) {
    const res = await c.sessions.updateOne(
      { session: s.session },
      { $set: { lastAt: now, ip: s.ip, location: s.location }, $setOnInsert: { session: s.session, firstPage: s.firstPage, createdAt: now } },
      { upsert: true },
    );
    return { isNew: res.upsertedCount === 1 };
  }
  const m = mem().sessions;
  const existing = m.get(s.session);
  if (existing) {
    existing.lastAt = now;
    return { isNew: false };
  }
  m.set(s.session, { ...s, createdAt: now, lastAt: now });
  return { isNew: true };
}

export async function sessionExists(session: string) {
  const c = await collections();
  if (c) return (await c.sessions.countDocuments({ session }, { limit: 1 })) > 0;
  return mem().sessions.has(session);
}

// ── Admin helpers ──
export type SessionSummary = ChatSession & { count: number; lastText: string };

export async function listSessions(): Promise<SessionSummary[]> {
  const c = await collections();
  const sessions = c
    ? ((await c.sessions.find({}, { projection: { _id: 0 } }).sort({ lastAt: -1 }).limit(300).toArray()) as ChatSession[])
    : Array.from(mem().sessions.values()).sort((a, b) => b.lastAt - a.lastAt);
  return Promise.all(
    sessions.map(async (s) => {
      const msgs = await getMessages(s.session);
      return { ...s, count: msgs.length, lastText: msgs[msgs.length - 1]?.text || "" };
    }),
  );
}

export async function getSession(session: string): Promise<ChatSession | null> {
  const c = await collections();
  if (c) return (await c.sessions.findOne({ session }, { projection: { _id: 0 } })) as ChatSession | null;
  return mem().sessions.get(session) || null;
}

export async function deleteSession(session: string) {
  const c = await collections();
  if (c) {
    await c.msgs.deleteMany({ session });
    await c.sessions.deleteOne({ session });
    return;
  }
  const m = mem();
  m.sessions.delete(session);
  g._memMsgs = m.msgs.filter((x) => x.session !== session);
}
