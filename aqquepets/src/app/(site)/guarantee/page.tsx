import Link from "next/link";
import type { Metadata } from "next";
import { GuaranteeBand } from "@/components/GuaranteeBand";

export const metadata: Metadata = { title: "6-month health guarantee", description: "Every puppy, kitten and albino python comes with a 6-month health guarantee." };

export default function GuaranteePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Our guarantee</span></nav>
          <h1>Our 6-month health guarantee</h1>
          <p>Every pet we rehome — puppy, kitten or albino python — is covered for six months from the day you collect it.</p>
        </div>
      </section>
      <section className="section">
        <div className="container"><GuaranteeBand /></div>
        <div className="container prose" style={{ marginTop: 56 }}>
          <h2>What's covered</h2>
          <ul>
            <li>Hereditary and congenital conditions diagnosed by a registered vet within 6 months of collection.</li>
            <li>For pythons: health problems present at the time of sale, such as respiratory infection or retained shed.</li>
          </ul>
          <h2>What we'll do</h2>
          <ul>
            <li>Cover reasonable vet treatment costs for the covered condition, up to the price you paid; or</li>
            <li>Offer a replacement pet of similar value, when one is available.</li>
          </ul>
          <h2>How to claim</h2>
          <ul>
            <li>Take your pet for a vet check within 7 days of collection and keep the report.</li>
            <li>If your vet diagnoses a covered condition, message us with the vet's written diagnosis.</li>
            <li>We'll reply within 2 working days and agree next steps with you.</li>
          </ul>
          <h2>Not covered</h2>
          <ul>
            <li>Injury, accidents, or illness caused by care that doesn't follow the guidance we provide.</li>
            <li>Routine treatments such as vaccinations, neutering, worming and flea treatment.</li>
          </ul>
          <p className="note">This guarantee is in addition to your legal rights as a consumer, and does not affect them.</p>
        </div>
      </section>
    </>
  );
}
