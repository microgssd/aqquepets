import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PETS, getPet, formatUsd, formatCad, toCad, categoryFor } from "@/lib/pets";
import { getCatalog, getListedPet } from "@/lib/catalog";
import { PetCard, OfferRibbon } from "@/components/PetCard";
import { ChatAboutButton } from "@/components/ChatWidget";
import { IconShield, IconCheck } from "@/components/Icons";

export const dynamicParams = false;
export const revalidate = 3600;
export function generateStaticParams() {
  return PETS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPet(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.breed}`,
    description: `${p.name} is a ${p.age} ${p.sex.toLowerCase()} ${p.breed}. ${p.tagline}. 6-month health guarantee.`,
    openGraph: { images: [p.image] },
  };
}

export default async function PetPage({ params }: { params: { slug: string } }) {
  const pet = await getListedPet(params.slug);
  if (!pet) notFound();
  const cat = categoryFor(pet.species);
  const similar = (await getCatalog(pet.species)).filter((p) => p.slug !== pet.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${pet.name} — ${pet.breed}`,
    image: pet.image,
    description: pet.description,
    offers: [
      { "@type": "Offer", price: pet.price, priceCurrency: "USD", availability: "https://schema.org/InStock" },
      { "@type": "Offer", price: toCad(pet.price), priceCurrency: "CAD", availability: "https://schema.org/InStock" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb" style={{ paddingTop: 28 }}>
          <Link href="/">Home</Link><span>/</span>
          <Link href={`/${cat.slug}`}>{cat.title}</Link><span>/</span>
          <span>{pet.name}</span>
        </nav>

        <div className="detail">
          <div>
            <div className="detail-photo">
              <Image src={pet.image} alt={`${pet.name}, ${pet.breed}`} width={1280} height={960} priority />
              <span className="badge"><IconShield size={14} /> 6-month guarantee</span>
              <OfferRibbon text={pet.offer} />
              {pet.sample && <span className="badge-sample">Sample photo</span>}
            </div>

            <section className="detail-section">
              <h2>About {pet.name}</h2>
              <p>{pet.description}</p>
              <div className="pet-tags" style={{ marginTop: 16 }}>
                {pet.temperament.map((t) => <span key={t} className="tag" style={{ fontSize: 14, padding: "7px 12px" }}>{t}</span>)}
              </div>
              {pet.popularity && (
                <div className="popularity">
                  <span className="pop-icon" aria-hidden="true">★</span>
                  <div>
                    <b>{pet.popularity.headline}</b>
                    <p>{pet.popularity.detail}</p>
                    {pet.popularity.source && <small>Source: {pet.popularity.source}</small>}
                  </div>
                </div>
              )}
            </section>

            <section className="detail-section">
              <h2>Health &amp; details</h2>
              <div className="facts">
                {[{ label: "Breed", value: pet.breed }, { label: "Colour", value: pet.colour }, ...pet.facts].map((f) => (
                  <div key={f.label} className="fact"><span>{f.label}</span><b>{f.value}</b></div>
                ))}
              </div>
            </section>

            <section className="detail-section">
              <h2>What comes home with {pet.name}</h2>
              <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 10, margin: 0 }}>
                {[
                  "6-month health guarantee certificate",
                  pet.species === "python" ? "Feeding and husbandry record" : "Health and vaccination record",
                  pet.species === "python" ? "Enclosure set-up guide" : "Starter food and familiar-scent blanket",
                  "Lifetime advice from our team",
                ].map((t) => (
                  <li key={t} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 17 }}>
                    <span style={{ color: "var(--forest)" }}><IconCheck size={20} /></span>{t}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="detail-panel" aria-label={`${pet.name} summary`}>
            <span className="eyebrow">{pet.breed}</span>
            <h1>{pet.name}</h1>
            <p className="tagline">{pet.tagline}</p>
            <div className="detail-prices">
              <div className="detail-price">{formatUsd(pet.price)}</div>
              <div className="detail-price-alt">{formatCad(pet.price)}</div>
            </div>
            <div className="meta-grid">
              <div className="meta"><small>Age</small><b>{pet.age}</b></div>
              <div className="meta"><small>Sex</small><b>{pet.sex}</b></div>
              <div className="meta"><small>Colour</small><b>{pet.colour}</b></div>
              <div className="meta"><small>Status</small><b>Available</b></div>
            </div>
            <Link href="/guarantee" className="g-strip" style={{ textDecoration: "none" }}>
              <IconShield size={28} />
              <span><b>6-month health guarantee</b><small>Covered conditions put right — vet costs or replacement.</small></span>
            </Link>
            <ChatAboutButton petName={pet.name} />
            <Link href={`/${cat.slug}`} className="btn btn-ghost">Back to all {cat.plural}</Link>
          </aside>
        </div>

        <section className="detail-section" style={{ marginTop: 80 }}>
          <div className="section-head" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>You might also love</h2>
            <Link href={`/${cat.slug}`} className="link-arrow">See all {cat.plural} →</Link>
          </div>
          <div className="pet-grid">{similar.map((p) => <PetCard key={p.slug} pet={p} />)}</div>
        </section>
      </div>
    </>
  );
}
