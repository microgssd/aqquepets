"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function MessageActions({ id, read }: { id: string; read: boolean }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const call = async (method: string, body?: object) => {
    await fetch(`/api/admin/messages/${id}`, { method, headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    router.refresh();
  };
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => call("PATCH", { read: !read })}>{read ? "Mark unread" : "Mark read"}</button>
      {!confirming ? (
        <button type="button" className="btn btn-danger btn-sm" onClick={() => setConfirming(true)}>Delete</button>
      ) : (
        <>
          <button type="button" className="btn btn-danger btn-sm" onClick={() => call("DELETE")}>Confirm delete</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirming(false)}>Keep</button>
        </>
      )}
    </div>
  );
}
