import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, petsBySpecies } from "@/lib/pets";
import { REVIEWS } from "@/lib/reviews";
import { getCatalog } from "@/lib/catalog";
import { HeroVideo } from "@/components/HeroVideo";
import { FeaturedPets } from "@/components/FeaturedPets";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { Reviews } from "@/components/Reviews";
import { IconShield, IconVet, IconSyringe, IconChip, IconHome, IconBook, IconTruck, IconCheck } from "@/components/Icons";

const FAQS = [
  ["What does the 6-month health guarantee cover?", "Hereditary and congenital conditions diagnosed by a registered vet within six months of collection. We cover the treatment cost up to the purchase price or offer a replacement pet."],
  ["Can I visit before I commit?", "Yes. You're welcome to meet your pet in person before you reserve."],
  ["What comes home with my pet?", "A health record, vaccination and microchip details (puppies and kittens), feeding guide, a few days of food or feed, and lifetime advice from our team."],
  ["Do you deliver?", "Collection is preferred so you can see where your pet was raised. Ask us about delivery options for your area."],
  ["Are albino pythons good for beginners?", "Yes. Ball pythons are calm, stay a manageable size and are easy to care for. Every python leaves us feeding reliably on frozen-thawed food."],
  ["How do I reserve a pet?", "Message us using the live chat or contact page. We'll answer your questions and explain how reservation works."],
];

export const revalidate = 3600;

export default async function Home() {
  const pets = await getCatalog();
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <HeroVideo />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Puppies · Kittens · Albino Pythons</span>
            <h1 style={{ marginTop: 18 }}>
              Your new best friend is <em>already running</em> to you
            </h1>
            <p className="hero-lead">
              Healthy, home-raised pets from caring breeders — vet-checked, ready to go home and backed by a 6-month health guarantee.
            </p>
            <div className="hero-actions">
              <Link href="/puppies" className="btn btn-primary">Browse puppies</Link>
              <Link href="/kittens" className="btn btn-outline-light">See kittens</Link>
            </div>
            <div className="hero-trust">
              <span><IconShield size={18} /> 6-month health guarantee</span>
              <span><IconVet size={18} /> Vet-checked</span>
              <span><IconChip size={18} /> Microchipped</span>
            </div>
          </div>
          <div className="hero-seal" aria-label="6-month health guarantee"><b>6</b><span>Month<br />Guarantee</span></div>
        </div>
      </section>

      {/* Ticker */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k} style={{ display: "inline-flex", gap: 48 }}>
              <span>6-month health guarantee on every pet</span>
              <span>Vet-checked &amp; microchipped</span>
              <span>Home-raised with love</span>
              <span>Lifetime advice &amp; support</span>
              <span>Meet before you commit</span>
            </span>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Find your match</span>
              <h2>Three kinds of happy</h2>
            </div>
            <p>Whether you want a playful pup, a purring lap cat or a striking albino python, every pet comes ready for its new home.</p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <Link key={c.slug} href={`/${c.slug}`} className="cat-card">
                <Image src={c.image} alt="" width={640} height={480} priority={i === 0} />
                <div className="cat-body">
                  <h3>{c.title}</h3>
                  <p>{c.blurb}</p>
                  <span className="cat-count">{petsBySpecies(c.species).length} available →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured pets */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container"><FeaturedPets pets={pets} /></div>
      </section>

      {/* Guarantee */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container"><GuaranteeBand /></div>
      </section>

      {/* What's included */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Ready for home</span>
              <h2>Everything they need, from day one</h2>
            </div>
            <p>Each pet leaves with the essentials and a care plan, so the first weeks are calm for everyone.</p>
          </div>
          <div className="features">
            <div className="feature"><span className="g-icon"><IconVet /></span><h3>Vet health check</h3><p>Every pet is examined by a vet before it goes home.</p></div>
            <div className="feature"><span className="g-icon"><IconSyringe /></span><h3>Vaccinated &amp; wormed</h3><p>Puppies and kittens have their first vaccination and parasite treatment.</p></div>
            <div className="feature"><span className="g-icon"><IconChip /></span><h3>Microchipped</h3><p>Registered to you on collection, for peace of mind.</p></div>
            <div className="feature"><span className="g-icon"><IconBook /></span><h3>Care pack</h3><p>Feeding guide, health record, starter food and a familiar-scent blanket.</p></div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Simple &amp; safe</span>
              <h2>How it works</h2>
            </div>
          </div>
          <div className="steps">
            <div className="step"><div className="step-num">01</div><h3>Choose your pet</h3><p>Browse puppies, kittens and albino pythons, each with full details.</p></div>
            <div className="step"><div className="step-num">02</div><h3>Chat with us</h3><p>Ask anything in live chat — we reply quickly and honestly.</p></div>
            <div className="step"><div className="step-num">03</div><h3>Meet &amp; reserve</h3><p>Visit in person, then reserve when you're sure.</p></div>
            <div className="step"><div className="step-num">04</div><h3>Welcome home</h3><p>Collect your pet with its care pack and 6-month guarantee.</p></div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="reviews-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Happy families</span>
              <h2 id="reviews-title">What our families say</h2>
            </div>
          </div>
        </div>
        <Reviews reviews={REVIEWS} />
      </section>

      {/* Promise strip */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container features" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          {[
            [IconHome, "Home-raised", "Socialised with people, sounds and everyday life."],
            [IconTruck, "Collection or delivery", "Collect in person, or ask about delivery to you."],
            [IconCheck, "Honest descriptions", "Real temperament notes and full health details."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof IconHome;
            return (
              <div key={t as string} className="feature"><span className="g-icon"><I /></span><h3>{t as string}</h3><p>{d as string}</p></div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ paddingTop: 0 }} id="faq">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Questions</span>
              <h2>Frequently asked</h2>
            </div>
          </div>
          <div className="faq">
            {FAQS.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container">
        <div className="cta">
          <div>
            <h2>Found the one? Let's talk.</h2>
            <p>Open the live chat and we'll answer within minutes during opening hours.</p>
          </div>
          <Link href="/contact" className="btn btn-light">Start a conversation</Link>
        </div>
      </section>
    </>
  );
}
