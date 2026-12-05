import Link from "next/link";
import { Logo } from "./Logo";
import { IconShield } from "./Icons";

export function Header() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="nav" aria-label="Main">
            <Link href="/puppies">Puppies</Link>
            <Link href="/kittens">Kittens</Link>
            <Link href="/albino-pythons">Albino Pythons</Link>
            <Link href="/guarantee">Our Guarantee</Link>
            <Link href="/about">About</Link>
          </nav>
          <div className="header-cta">
            <Link href="/guarantee" className="guarantee-chip"><IconShield size={18} /> 6-month guarantee</Link>
            <Link href="/contact" className="btn btn-dark" style={{ minHeight: 44 }}>Contact</Link>
          </div>
        </div>
      </header>
    </>
  );
}
