import { PETS, CAD_PER_USD } from "@/lib/pets";
import { getSettingsFresh } from "@/lib/settings";
import { PetsForm } from "@/components/admin/PetsForm";

export default async function PetsAdmin() {
  const s = await getSettingsFresh();
  const rows = PETS.map((p) => ({
    slug: p.slug, name: p.name, breed: p.breed, species: p.species, image: p.image,
    price: s.prices[p.slug] ?? p.price,
    offer: s.offers[p.slug] ?? "",
  }));
  return (
    <>
      <h1 className="admin-title">Pets &amp; prices</h1>
      <p className="admin-lead">Prices are in USD. CAD is calculated at {CAD_PER_USD} and rounded to the nearest $10. Leave an offer blank to use the default ribbon.</p>
      <PetsForm rows={rows} defaultOffer={s.defaultOffer} rate={CAD_PER_USD} />
    </>
  );
}
