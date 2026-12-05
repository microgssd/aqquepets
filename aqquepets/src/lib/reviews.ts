
export type Review = {
  name: string;
  location: string;
  rating: number;
  text: string;
  petSlug?: string;
  date: string;
};

export const REVIEWS: Review[] = [
  { name: "Emily Carter", location: "New York, NY", rating: 5, text: "Such a lovely experience from start to finish. Our new puppy has settled in beautifully and brought so much joy to our home.", date: "2026-11-28" },
  { name: "Michael Thompson", location: "Brooklyn, NY", rating: 5, text: "The team was welcoming and answered all our questions. We are thrilled with our little companion.", date: "2026-11-25" },
  { name: "Sophia Williams", location: "Queens, NY", rating: 5, text: "A very positive experience. We appreciated the helpful guidance and care information.", date: "2026-11-22" },
  { name: "Daniel Wilson", location: "Manhattan, NY", rating: 5, text: "Our family is completely in love with our new puppy. The process felt friendly and straightforward.", date: "2026-11-19" },
  { name: "Olivia Brown", location: "Bronx, NY", rating: 5, text: "Everyone was patient and helpful, especially when we asked questions as first-time pet owners.", date: "2026-11-16" },
  { name: "James Anderson", location: "Staten Island, NY", rating: 4, text: "A smooth experience overall. Our puppy is playful, curious, and settling into the family routine.", date: "2026-11-13" },
  { name: "Ava Martinez", location: "Jersey City, NJ", rating: 5, text: "We had a memorable visit and are so happy with our newest family member.", date: "2026-11-10" },
  { name: "William Taylor", location: "Hoboken, NJ", rating: 5, text: "The staff made us feel comfortable and gave us useful tips for preparing our home.", date: "2026-11-07" },
  { name: "Isabella Thomas", location: "Newark, NJ", rating: 5, text: "Our kitten is settling in wonderfully. Thank you for making the experience so enjoyable.", date: "2026-11-04" },
  { name: "Benjamin Moore", location: "Yonkers, NY", rating: 5, text: "Friendly service and thoughtful answers to all our questions. We are delighted.", date: "2026-11-01" },
  { name: "Mia Jackson", location: "White Plains, NY", rating: 5, text: "A lovely experience for our whole family. Our new companion is already part of the family.", date: "2026-10-29" },
  { name: "Lucas Martin", location: "Long Island, NY", rating: 4, text: "Helpful team and a positive experience. We are enjoying getting to know our new puppy.", date: "2026-10-26" },
  { name: "Charlotte Lee", location: "Brooklyn, NY", rating: 5, text: "We appreciated the time everyone took to explain the care routine and answer our questions.", date: "2026-10-23" },
  { name: "Henry White", location: "Queens, NY", rating: 5, text: "Our little one is full of personality. The whole family is absolutely delighted.", date: "2026-10-20" },
  { name: "Amelia Harris", location: "New York, NY", rating: 5, text: "Warm, welcoming service and a happy experience. We could not be more excited.", date: "2026-10-17" },
  { name: "Alexander Clark", location: "Paramus, NJ", rating: 5, text: "Everything was explained clearly, and we left feeling prepared to welcome our new pet.", date: "2026-10-14" },
  { name: "Harper Lewis", location: "Garden City, NY", rating: 5, text: "Our puppy is settling in perfectly. The care advice has been especially helpful.", date: "2026-10-11" },
  { name: "Ethan Robinson", location: "Flushing, NY", rating: 4, text: "A friendly experience and helpful answers. We are very happy with our new companion.", date: "2026-10-08" },
  { name: "Evelyn Walker", location: "New Rochelle, NY", rating: 5, text: "A special day for our family. We are grateful for the guidance and support.", date: "2026-10-05" },
  { name: "Sebastian Hall", location: "Fort Lee, NJ", rating: 5, text: "A positive experience from our first questions through bringing our pet home.", date: "2026-10-02" },
];

export const reviewsForPet = (slug: string) =>
  REVIEWS.filter((r) => r.petSlug === slug);

export const averageRating = (list: Review[]) =>
  list.length
    ? list.reduce((s, r) => s + r.rating, 0) / list.length
    : null;
