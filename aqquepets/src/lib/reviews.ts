export type Review = {
  name: string;
  location: string;
  rating: number; // 1–5
  text: string;
  petSlug?: string; // links the review to a pet page
  date: string; // ISO date
};

/**
 * Real reviews from verified buyers go here (or load them from the database).
 * Intentionally empty: the reviews section shows its empty state until real reviews exist.
 */
export const REVIEWS: Review[] = [];

export const reviewsForPet = (slug: string) => REVIEWS.filter((r) => r.petSlug === slug);
export const averageRating = (list: Review[]) =>
  list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : null;
