import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/pets";
import { getCatalog } from "@/lib/catalog";
import { PetCard } from "@/components/PetCard";
import { GuaranteeBand } from "@/components/GuaranteeBand";

export const dynamicParams = false;
export const revalidate = 3600;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = CATEGORIES.find((x) => x.slug === params.category);
  return c ? { title: `${c.title} for sale`, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const cat = CATEGORIES.find((c) => c.slug === params.category);
  if (!cat) notFound();
  const pets = await getCatalog(cat.species);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{cat.title}</span></nav>
          <h1>{cat.title} looking for homes</h1>
          <p>{cat.blurb} Every one comes with our 6-month health guarantee.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="pet-grid">
            {pets.map((p, i) => <PetCard key={p.slug} pet={p} priority={i < 3} />)}
          </div>
        </div>
      </section>
      <section className="container"><GuaranteeBand /></section>
    </>
  );
}
