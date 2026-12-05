import { PETS, Pet, Species } from "./pets";
import { getSettings, Settings } from "./settings";

export type ListedPet = Pet & { offer: string };

export const applySettings = (pet: Pet, s: Settings): ListedPet => ({
  ...pet,
  price: s.prices[pet.slug] ?? pet.price,
  offer: s.offers[pet.slug] ?? s.defaultOffer,
});

/** Pets with admin price and offer overrides applied. */
export async function getCatalog(species?: Species): Promise<ListedPet[]> {
  const s = await getSettings();
  return PETS.filter((p) => !species || p.species === species).map((p) => applySettings(p, s));
}

export async function getListedPet(slug: string): Promise<ListedPet | undefined> {
  const s = await getSettings();
  const p = PETS.find((x) => x.slug === slug);
  return p && applySettings(p, s);
}
