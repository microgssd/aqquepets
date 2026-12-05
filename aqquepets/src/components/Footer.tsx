import Link from "next/link";
import { Logo } from "./Logo";
import { getSettings } from "@/lib/settings";

export async function Footer() {
  const { email } = await getSettings();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo light />
            <p style={{ marginTop: 16, maxWidth: 320 }}>
              Healthy, well-socialised puppies, kittens and albino pythons — every one backed by our 6-month health guarantee.
            </p>
          </div>
          <div>
            <h4>Pets</h4>
            <Link href="/puppies">Puppies</Link>
            <Link href="/kittens">Kittens</Link>
            <Link href="/albino-pythons">Albino Pythons</Link>
          </div>
          <div>
            <h4>Help</h4>
            <Link href="/guarantee">6-month guarantee</Link>
            <Link href="/#faq">FAQs</Link>
            <Link href="/contact">Contact &amp; live chat</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/about">About us</Link>
            <Link href="/privacy">Privacy policy</Link>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} aqquepets. All rights reserved.</span>
          <span>Responsible rehoming · Health guaranteed</span>
        </div>
      </div>
    </footer>
  );
}
