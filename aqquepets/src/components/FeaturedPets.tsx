"use client";
import { useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/pets";
import type { ListedPet } from "@/lib/catalog";
import { PetCard } from "./PetCard";

export function FeaturedPets({ pets }: { pets: ListedPet[] }) {
  const [active, setActive] = useState(CATEGORIES[0].species);
  const cat = CATEGORIES.find((c) => c.species === active)!;
  const shown = pets.filter((p) => p.species === active);
  return (
    <>
      <div className="section-head">
        <div>
          <span className="eyebrow">Available now</span>
          <h2>Meet our pets</h2>
          <p>Every pet is vet-checked, raised with care and covered by our 6-month health guarantee.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Pet type">
          {CATEGORIES.map((c) => (
            <button key={c.slug} role="tab" className="tab" aria-selected={c.species === active} onClick={() => setActive(c.species)}>
              {c.title}
            </button>
          ))}
        </div>
      </div>
      <div className="pet-grid">
        {shown.map((p) => <PetCard key={p.slug} pet={p} />)}
      </div>
      <p style={{ textAlign: "center", marginTop: 32 }}>
        <Link href={`/${cat.slug}`} className="btn btn-ghost">View all {cat.plural}</Link>
      </p>
    </>
  );
}
