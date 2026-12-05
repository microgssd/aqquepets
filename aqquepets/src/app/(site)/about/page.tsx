import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About us" };

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></nav>
          <h1>Raised with love, rehomed with care</h1>
          <p>aqquepets helps healthy, well-socialised pets find families who will treasure them.</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail" style={{ paddingTop: 0, alignItems: "center" }}>
          <div className="detail-photo"><Image src="/pets/pup5.webp" alt="Beagle puppy lying on grass" width={1280} height={960} /></div>
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>Our promise</h2>
            <p>Every pet is raised in a home environment, handled daily and checked by a vet before it leaves. We'd rather take a little longer to find the right family than rush a match.</p>
            <p>That's why every puppy, kitten and albino python comes with our 6-month health guarantee and lifetime advice from our team.</p>
            <p style={{ marginTop: 24 }}><Link href="/contact" className="btn btn-primary">Talk to us</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
