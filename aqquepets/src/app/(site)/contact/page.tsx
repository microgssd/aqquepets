import Link from "next/link";
import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";
import { OpenChatButton } from "@/components/ChatWidget";
import { ContactForm } from "@/components/ContactForm";
import { PETS } from "@/lib/pets";

export const metadata: Metadata = { title: "Contact & live chat" };

export const revalidate = 3600;

export default async function Contact() {
  const { email } = await getSettings();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav>
          <h1>Let's find your perfect pet</h1>
          <p>The fastest way to reach us is live chat — messages come straight to our team and we reply right here.</p>
        </div>
      </section>
      <section className="section">
        <div className="container features" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          <div className="feature">
            <h3 style={{ marginTop: 0 }}>Live chat</h3>
            <p>Ask about any pet, the guarantee or reservations.</p>
            <div style={{ marginTop: 18 }}><OpenChatButton /></div>
          </div>
          <div className="feature">
            <h3 style={{ marginTop: 0 }}>Email</h3>
            <p>Prefer email? Write to us and we'll reply within one working day.</p>
            <p style={{ marginTop: 18 }}><a className="link-arrow" href={`mailto:${email}`}>{email}</a></p>
          </div>
          <div className="feature">
            <h3 style={{ marginTop: 0 }}>Visits</h3>
            <p>Meet your pet in person before you reserve. Ask in chat or use the form to book a time.</p>
          </div>
        </div>
        <div className="container" style={{ marginTop: 40, maxWidth: 860 }}>
          <ContactForm petOptions={PETS.map((p) => `${p.name} (${p.breed})`)} />
        </div>
      </section>
    </>
  );
}
