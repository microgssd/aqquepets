import Link from "next/link";
import Image from "next/image";
import { formatUsd, formatCad } from "@/lib/pets";
import type { ListedPet } from "@/lib/catalog";
import { IconShield } from "./Icons";

export function OfferRibbon({ text }: { text: string }) {
  if (!text) return null;
  return <span className="ribbon"><span>{text}</span></span>;
}

export function PetCard({ pet, priority = false }: { pet: ListedPet; priority?: boolean }) {
  return (
    <Link href={`/pets/${pet.slug}`} className="pet-card">
      <div className="pet-photo">
        <Image src={pet.image} alt={`${pet.name}, ${pet.breed}`} width={640} height={480} priority={priority} />
        <span className="badge"><IconShield size={14} /> 6-mo guarantee</span>
        <OfferRibbon text={pet.offer} />
        {pet.sample && <span className="badge-sample">Sample photo</span>}
      </div>
      <div className="pet-body">
        <div className="pet-top">
          <h3>{pet.name}</h3>
          <span className="price">{formatUsd(pet.price)}<small className="price-alt">{formatCad(pet.price)}</small></span>
        </div>
        <p className="pet-breed">{pet.breed} · {pet.sex} · {pet.age}</p>
        <div className="pet-tags">
          {pet.temperament.slice(0, 3).map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="pet-foot">
          <span>Available now</span>
          <span aria-hidden="true">Meet {pet.name} →</span>
        </div>
      </div>
    </Link>
  );
}
