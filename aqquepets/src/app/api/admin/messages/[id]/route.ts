import { NextRequest, NextResponse } from "next/server";
import { deleteContact, setContactRead } from "@/lib/contactStore";

export const dynamic = "force-dynamic";

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { read } = (await req.json().catch(() => ({}))) as { read?: boolean };
  await setContactRead(params.id, Boolean(read));
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  await deleteContact(params.id);
  return NextResponse.json({ ok: true });
}
