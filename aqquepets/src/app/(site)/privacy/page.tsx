import Link from "next/link";
import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Privacy policy" };

export const revalidate = 3600;

export default async function Privacy() {
  const { email } = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Privacy</span></nav>
          <h1>Privacy policy</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2 style={{ marginTop: 0 }}>Live chat</h2>
          <p>When you send a message through live chat, we receive your message, the page you were on, your IP address and an approximate location (city, region and country) derived from it. We use this to answer you, to understand where enquiries come from and to prevent spam and fraud.</p>
          <p>Chat messages are delivered to our team through Telegram and stored securely for up to 12 months, then deleted.</p>
          <h2>Contact form</h2>
          <p>When you use the contact form we store your name, email, optional phone number, message, IP address and approximate location, so we can reply and block spam.</p>
          <h2>Your rights</h2>
          <p>You can ask us for a copy of your chat data or ask us to delete it at any time by emailing <a href={`mailto:${email}`}>{email}</a>.</p>
          <h2>Cookies</h2>
          <p>We store a random chat ID in your browser so your conversation continues if you reload the page. We don't use advertising cookies.</p>
        </div>
      </section>
    </>
  );
}
