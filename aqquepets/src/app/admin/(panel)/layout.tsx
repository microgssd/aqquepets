import Link from "next/link";
import type { Metadata } from "next";
import { LogoMark } from "@/components/Logo";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { hasDb } from "@/lib/db";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin">
      <aside className="admin-side">
        <Link href="/admin" className="admin-brand"><LogoMark size={36} /> <span>Admin</span></Link>
        <nav className="admin-nav" aria-label="Admin">
          <Link href="/admin">Overview</Link>
          <Link href="/admin/pets">Pets &amp; prices</Link>
          <Link href="/admin/chats">Live chats</Link>
          <Link href="/admin/messages">Contact form</Link>
          <Link href="/admin/settings">Settings</Link>
        </nav>
        <div className="admin-side-foot">
          <Link href="/" target="_blank">View site ↗</Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="admin-main">
        {!hasDb() && (
          <p className="note" style={{ marginTop: 0 }}>
            MongoDB isn't connected (MONGODB_URI). Changes can't be saved and contact messages aren't stored until it is.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
