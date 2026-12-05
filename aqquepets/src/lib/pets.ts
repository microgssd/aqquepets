export type Species = "puppy" | "kitten" | "python";

export type Pet = {
  slug: string;
  name: string;
  species: Species;
  breed: string;
  sex: "Male" | "Female";
  age: string;
  colour: string;
  /** Price in USD. CAD is derived with toCad(). */
  price: number;
  image: string;
  tagline: string;
  temperament: string[];
  description: string;
  facts: { label: string; value: string }[];
  /** true = demo listing (AI-generated photo). Shows the demo banner + badge. */
  sample: boolean;
  /** Real, sourced breed popularity note (no invented numbers). */
  popularity?: { headline: string; detail: string; source?: string };
};

/**
 * Prices are stored in USD. CAD is shown alongside, converted at this rate and
 * rounded to the nearest $10. Update CAD_PER_USD when the exchange rate moves.
 */
export const CAD_PER_USD = 1.38;

export const toCad = (usd: number) => Math.round((usd * CAD_PER_USD) / 10) * 10;

const fmt = (n: number) => n.toLocaleString("en-US");
export const formatUsd = (usd: number) => `US$${fmt(usd)}`;
export const formatCad = (usd: number) => `CA$${fmt(toCad(usd))}`;

export const CATEGORIES: {
  slug: string;
  species: Species;
  title: string;
  plural: string;
  blurb: string;
  image: string;
}[] = [
  {
    slug: "puppies",
    species: "puppy",
    title: "Puppies",
    plural: "puppies",
    blurb: "Playful, people-loving pups raised in a home, socialised with children and other pets.",
    image: "/pets/pup1.webp",
  },
  {
    slug: "kittens",
    species: "kitten",
    title: "Kittens",
    plural: "kittens",
    blurb: "Litter-trained, gently handled kittens from calm homes, ready for cuddles and play.",
    image: "/pets/kit6.webp",
  },
  {
    slug: "albino-pythons",
    species: "python",
    title: "Albino Pythons",
    plural: "albino pythons",
    blurb: "Captive-bred albino ball python morphs, feeding well and handled regularly.",
    image: "/pets/py1.webp",
  },
];

const puppyFacts = (extra: { label: string; value: string }[] = []) => [
  { label: "Vaccinations", value: "First vaccination done" },
  { label: "Microchipped", value: "Yes" },
  { label: "Wormed & flea treated", value: "Yes, up to date" },
  { label: "Vet health check", value: "Completed" },
  { label: "Ready to leave", value: "Now" },
  ...extra,
];

const kittenFacts = (extra: { label: string; value: string }[] = []) => [
  { label: "Vaccinations", value: "First vaccination done" },
  { label: "Microchipped", value: "Yes" },
  { label: "Litter trained", value: "Yes" },
  { label: "Vet health check", value: "Completed" },
  { label: "Ready to leave", value: "Now" },
  ...extra,
];

const pythonFacts = (length: string, extra: { label: string; value: string }[] = []) => [
  { label: "Captive bred", value: "Yes" },
  { label: "Length", value: length },
  { label: "Feeding", value: "Frozen-thawed mice, weekly" },
  { label: "Last shed", value: "Clean, in one piece" },
  { label: "Handling", value: "Handled 3–4 times a week" },
  ...extra,
];

export const PETS: Pet[] = [
  // ───────────── Puppies ─────────────
  {
    slug: "bella-golden-retriever",
    name: "Bella",
    species: "puppy",
    breed: "Golden Retriever",
    sex: "Female",
    age: "10 weeks",
    colour: "Light golden",
    price: 1450,
    image: "/pets/pup1.webp",
    tagline: "Sunshine in a fluffy coat",
    temperament: ["Gentle", "Family-friendly", "Eager to please"],
    description:
      "Bella is the first to greet you at the door and the last to leave a cuddle. She already sits on cue, loves a squeaky toy and settles happily in her crate at night. Golden Retrievers are patient with children and easy to train, which makes Bella a lovely first family dog.",
    facts: puppyFacts([{ label: "Adult size", value: "Large (25–32 kg)" }]),
    sample: true,
    popularity: { headline: "#3 most popular dog breed in the US", detail: "Golden Retrievers have been in the AKC top 5 every year for over a decade.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "max-german-shepherd",
    name: "Max",
    species: "puppy",
    breed: "German Shepherd",
    sex: "Male",
    age: "11 weeks",
    colour: "Black and tan",
    price: 1350,
    image: "/pets/pup2.webp",
    tagline: "Clever, loyal and quick to learn",
    temperament: ["Intelligent", "Loyal", "Confident"],
    description:
      "Max is bright, curious and already watching everything you do. He picks up new games in minutes and loves his garden zoomies. He will thrive with an active owner who enjoys training, long walks and a dog that wants to be part of everything.",
    facts: puppyFacts([{ label: "Adult size", value: "Large (30–40 kg)" }]),
    sample: true,
    popularity: { headline: "#4 most popular dog breed in the US", detail: "A top-5 breed in the US for decades, prized as family dogs and working dogs.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "nova-siberian-husky",
    name: "Nova",
    species: "puppy",
    breed: "Siberian Husky",
    sex: "Female",
    age: "9 weeks",
    colour: "Grey and white, blue eyes",
    price: 1200,
    image: "/pets/pup3.webp",
    tagline: "Ice-blue eyes and a big personality",
    temperament: ["Playful", "Sociable", "Energetic"],
    description:
      "Nova has striking blue eyes and a talkative little howl. She is happiest with company and loves a game of tug. Huskies need plenty of exercise and a secure garden, so Nova suits an outdoorsy home that loves adventures.",
    facts: puppyFacts([{ label: "Adult size", value: "Medium (16–23 kg)" }]),
    sample: true,
    popularity: { headline: "#30 of 202 breeds in the US", detail: "Huskies sit firmly in the top third of America's most popular breeds.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "pongo-dalmatian",
    name: "Pongo",
    species: "puppy",
    breed: "Dalmatian",
    sex: "Male",
    age: "10 weeks",
    colour: "White with black spots",
    price: 1150,
    image: "/pets/pup4.webp",
    tagline: "Every spot comes with a wag",
    temperament: ["Outgoing", "Athletic", "Affectionate"],
    description:
      "Pongo is a happy, bouncy boy with perfectly placed spots. He loves people, enjoys running in the garden and then flops down for a nap on the nearest lap. He is BAER hearing tested and would love a sporty family.",
    facts: puppyFacts([
      { label: "Hearing test", value: "BAER tested, both ears" },
      { label: "Adult size", value: "Medium–large (20–32 kg)" },
    ]),
    sample: true,
    popularity: { headline: "#50 of 202 breeds in the US", detail: "A classic family breed that's less common, so your Dalmatian will stand out at the park.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "bailey-beagle",
    name: "Bailey",
    species: "puppy",
    breed: "Beagle",
    sex: "Male",
    age: "9 weeks",
    colour: "Tricolour",
    price: 950,
    image: "/pets/pup5.webp",
    tagline: "A nose for fun and a heart of gold",
    temperament: ["Merry", "Curious", "Good with kids"],
    description:
      "Bailey follows his nose everywhere and makes friends with everyone he meets. He is a compact, cheerful puppy who loves company and food-based games. Beagles fit well into busy family homes.",
    facts: puppyFacts([{ label: "Adult size", value: "Small–medium (9–11 kg)" }]),
    sample: true,
    popularity: { headline: "#7 most popular dog breed in the US", detail: "Beagles are a perennial top-10 breed, loved for their friendly, family-sized nature.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "smokey-french-bulldog",
    name: "Smokey",
    species: "puppy",
    breed: "French Bulldog",
    sex: "Male",
    age: "12 weeks",
    colour: "Blue",
    price: 1750,
    image: "/pets/pup6.webp",
    tagline: "Big bat ears, bigger charm",
    temperament: ["Easy-going", "Affectionate", "Apartment-friendly"],
    description:
      "Smokey is a relaxed little gentleman with a rare blue coat. He loves short walks, long naps and being right next to you on the sofa. Frenchies are great for flats and city living.",
    facts: puppyFacts([{ label: "Adult size", value: "Small (9–13 kg)" }]),
    sample: true,
    popularity: { headline: "#1 most popular dog breed in the US", detail: "The French Bulldog has been America's most popular breed four years running.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "teddy-cavapoo",
    name: "Teddy",
    species: "puppy",
    breed: "Cavapoo",
    sex: "Male",
    age: "10 weeks",
    colour: "Red",
    price: 1550,
    image: "/pets/pup7.webp",
    tagline: "A living, breathing teddy bear",
    temperament: ["Cuddly", "Low-shedding", "Gentle"],
    description:
      "Teddy has a soft, curly, low-shedding coat and the sweetest nature. He adores children, settles quickly and loves to be carried around. A wonderful choice for families and first-time owners.",
    facts: puppyFacts([{ label: "Adult size", value: "Small (5–10 kg)" }]),
    sample: true,
    popularity: { headline: "One of the most popular designer breeds", detail: "Cavapoos cross the Cavalier King Charles Spaniel (#12 in the US) with the Poodle (#6).", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "otis-pug",
    name: "Otis",
    species: "puppy",
    breed: "Pug",
    sex: "Male",
    age: "11 weeks",
    colour: "Fawn",
    price: 1000,
    image: "/pets/pup8.webp",
    tagline: "Small dog, huge personality",
    temperament: ["Comical", "Loving", "Low exercise"],
    description:
      "Otis is a little clown who will keep the whole family laughing. He loves people, enjoys short strolls and snores gently in his bed. Pugs are loyal companions that suit calmer homes.",
    facts: puppyFacts([{ label: "Adult size", value: "Small (6–8 kg)" }]),
    sample: true,
    popularity: { headline: "#38 of 202 breeds in the US", detail: "A long-time favourite companion breed for city and family homes.", source: "AKC 2025 breed rankings" },
  },
  {
    slug: "bruno-rottweiler",
    name: "Bruno",
    species: "puppy",
    breed: "Rottweiler",
    sex: "Male",
    age: "10 weeks",
    colour: "Black and rust",
    price: 1300,
    image: "/pets/pup9.webp",
    tagline: "A gentle giant in the making",
    temperament: ["Devoted", "Calm", "Protective"],
    description:
      "Bruno is a chunky, soft-natured boy who loves belly rubs. He is calm for his age and responds beautifully to gentle training. He will grow into a devoted family guardian with an experienced owner.",
    facts: puppyFacts([{ label: "Adult size", value: "Large (35–60 kg)" }]),
    sample: true,
    popularity: { headline: "#8 most popular dog breed in the US", detail: "Rottweilers are a top-10 breed, valued as loyal, calm family guardians.", source: "AKC 2025 breed rankings" },
  },

  // ───────────── Kittens ─────────────
  {
    slug: "marmalade-ginger-tabby",
    name: "Marmalade",
    species: "kitten",
    breed: "Ginger Tabby",
    sex: "Male",
    age: "10 weeks",
    colour: "Ginger",
    price: 450,
    image: "/pets/kit1.webp",
    tagline: "Pure orange sunshine",
    temperament: ["Friendly", "Playful", "Chatty"],
    description:
      "Marmalade is a confident little chap who purrs the moment you pick him up. He loves feather toys and is already using his scratching post. A perfect first kitten for any home.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "Ginger is a colour, not a breed", detail: "Around 4 in 5 ginger cats are male, and they're famous for outgoing, friendly personalities." },
  },
  {
    slug: "pepper-american-shorthair",
    name: "Pepper",
    species: "kitten",
    breed: "American Shorthair",
    sex: "Female",
    age: "11 weeks",
    colour: "Silver tabby",
    price: 700,
    image: "/pets/kit2.webp",
    tagline: "Classic stripes, easy-going soul",
    temperament: ["Calm", "Adaptable", "Good with kids"],
    description:
      "Pepper has a beautiful silver tabby coat and a relaxed, adaptable nature. She is happy playing on her own or curling up next to you, and gets on well with children.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "#9 most popular pedigreed cat breed", detail: "One of CFA's top-10 breeds, known for a sturdy build and easy-going nature.", source: "CFA 2026 breed rankings" },
  },
  {
    slug: "snowy-turkish-angora",
    name: "Snowy",
    species: "kitten",
    breed: "Turkish Angora",
    sex: "Female",
    age: "12 weeks",
    colour: "White, blue eyes",
    price: 1000,
    image: "/pets/kit3.webp",
    tagline: "A cloud with whiskers",
    temperament: ["Elegant", "Affectionate", "Clever"],
    description:
      "Snowy has a silky white coat and bright blue eyes. She is gentle, curious and loves being brushed. Snowy is hearing tested and would love a calm home with plenty of window perches.",
    facts: kittenFacts([{ label: "Hearing test", value: "Passed" }]),
    sample: true,
    popularity: { headline: "A rare, ancient breed", detail: "Turkish Angoras are one of the oldest natural cat breeds, recognised for centuries for their silky white coats." },
  },
  {
    slug: "miso-siamese",
    name: "Miso",
    species: "kitten",
    breed: "Siamese",
    sex: "Male",
    age: "11 weeks",
    colour: "Seal point",
    price: 850,
    image: "/pets/kit4.webp",
    tagline: "Blue-eyed and full of conversation",
    temperament: ["Vocal", "Loyal", "Intelligent"],
    description:
      "Miso will tell you all about his day. He is clever, follows people from room to room and loves puzzle toys. Siamese cats bond closely with their families.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "One of the oldest recognised cat breeds", detail: "The Siamese was among the first breeds recognised by cat registries and remains a classic choice." },
  },
  {
    slug: "oreo-tuxedo",
    name: "Oreo",
    species: "kitten",
    breed: "Tuxedo Domestic Shorthair",
    sex: "Male",
    age: "10 weeks",
    colour: "Black and white",
    price: 400,
    image: "/pets/kit5.webp",
    tagline: "Dressed for dinner, ready for play",
    temperament: ["Bold", "Playful", "Cuddly"],
    description:
      "Oreo wears his tuxedo with pride. He is a fearless explorer by day and a lap cat by night. A wonderful companion for a lively household.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "Tuxedo is a pattern, not a breed", detail: "The black-and-white tuxedo pattern appears in many breeds and is one of the most recognisable cat looks." },
  },
  {
    slug: "callie-calico",
    name: "Callie",
    species: "kitten",
    breed: "Calico",
    sex: "Female",
    age: "10 weeks",
    colour: "Tortoiseshell and white",
    price: 500,
    image: "/pets/kit6.webp",
    tagline: "Three colours, one big heart",
    temperament: ["Sweet", "Curious", "Playful"],
    description:
      "Callie is a pretty calico with a playful streak. She chases her ball toy for hours and then falls asleep in the nearest sunbeam.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "Calico is a pattern, not a breed", detail: "Because of how the colour genes work, almost all calico cats are female." },
  },
  {
    slug: "blue-british-shorthair",
    name: "Blue",
    species: "kitten",
    breed: "British Shorthair",
    sex: "Male",
    age: "12 weeks",
    colour: "Blue",
    price: 1100,
    image: "/pets/kit7.webp",
    tagline: "The teddy bear of cats",
    temperament: ["Placid", "Independent", "Gentle"],
    description:
      "Blue has the classic plush coat and round copper eyes. He is laid back, gentle with children and content in a flat or a house.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "#7 most popular pedigreed cat breed", detail: "A CFA top-10 breed, best known in exactly this blue colour.", source: "CFA 2026 breed rankings" },
  },
  {
    slug: "simba-bengal",
    name: "Simba",
    species: "kitten",
    breed: "Bengal",
    sex: "Male",
    age: "11 weeks",
    colour: "Brown rosetted",
    price: 1100,
    image: "/pets/kit8.webp",
    tagline: "A little leopard for your living room",
    temperament: ["Active", "Smart", "Adventurous"],
    description:
      "Simba has a glittering rosetted coat and boundless energy. He loves climbing, fetch and water play. Best with an owner who enjoys interactive games.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "One of the most sought-after spotted breeds", detail: "Bengals are prized for their leopard-like rosettes and playful, active nature." },
  },
  {
    slug: "willow-maine-coon",
    name: "Willow",
    species: "kitten",
    breed: "Maine Coon",
    sex: "Female",
    age: "12 weeks",
    colour: "Grey and white",
    price: 950,
    image: "/pets/kit9.webp",
    tagline: "A gentle giant in the making",
    temperament: ["Gentle", "Sociable", "Fluffy"],
    description:
      "Willow is a soft, fluffy future giant with a sweet, sociable nature. She gets along with dogs and children and loves to be brushed.",
    facts: kittenFacts(),
    sample: true,
    popularity: { headline: "#1 most popular pedigreed cat breed", detail: "The Maine Coon tops the CFA rankings for the second year in a row.", source: "CFA 2026 breed rankings" },
  },

  // ───────────── Albino pythons ─────────────
  {
    slug: "sunny-albino-ball-python",
    name: "Sunny",
    species: "python",
    breed: "Albino Ball Python",
    sex: "Female",
    age: "6 months",
    colour: "Yellow and white",
    price: 230,
    image: "/pets/py1.webp",
    tagline: "Classic albino, bright as a lemon",
    temperament: ["Docile", "Great feeder", "Beginner-friendly"],
    description:
      "Sunny is a calm classic albino with vivid yellow patterning. She feeds every week without fuss and is relaxed when handled. A perfect first snake.",
    facts: pythonFacts("~55 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "ghost-snow-ball-python",
    name: "Ghost",
    species: "python",
    breed: "Snow Ball Python",
    sex: "Male",
    age: "7 months",
    colour: "Pearl white",
    price: 450,
    image: "/pets/py2.webp",
    tagline: "Solid white with ruby eyes",
    temperament: ["Calm", "Curious", "Great feeder"],
    description:
      "Ghost is a striking pearl-white morph with red eyes. He is curious, slow-moving and easy to handle. A real centrepiece for a keeper's collection.",
    facts: pythonFacts("~60 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "banana-albino-ball-python",
    name: "Banana",
    species: "python",
    breed: "Albino Banana Ball Python",
    sex: "Male",
    age: "6 months",
    colour: "Golden yellow",
    price: 320,
    image: "/pets/py3.webp",
    tagline: "Golden and glowing",
    temperament: ["Docile", "Steady feeder", "Easy to handle"],
    description:
      "Banana has rich golden colour that deepens as he grows. He is a steady eater and very relaxed out of his enclosure.",
    facts: pythonFacts("~55 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "coral-albino-ball-python",
    name: "Coral",
    species: "python",
    breed: "Coral Glow Albino Ball Python",
    sex: "Female",
    age: "8 months",
    colour: "Coral orange and white",
    price: 380,
    image: "/pets/py4.webp",
    tagline: "Warm coral tones from head to tail",
    temperament: ["Gentle", "Great feeder", "Calm"],
    description:
      "Coral shows a gorgeous orange-and-cream pattern. She is gentle, feeds well and enjoys exploring during handling sessions.",
    facts: pythonFacts("~65 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "lilac-lavender-albino-ball-python",
    name: "Lilac",
    species: "python",
    breed: "Lavender Albino Ball Python",
    sex: "Female",
    age: "6 months",
    colour: "Lavender and yellow",
    price: 480,
    image: "/pets/py5.webp",
    tagline: "Soft lavender with butter-yellow pattern",
    temperament: ["Docile", "Curious", "Great feeder"],
    description:
      "Lilac is a sought-after lavender albino with dreamy pastel colours. She is calm in the hand and feeds reliably every week.",
    facts: pythonFacts("~55 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "butter-albino-pastel-ball-python",
    name: "Butter",
    species: "python",
    breed: "Albino Pastel Ball Python",
    sex: "Male",
    age: "7 months",
    colour: "Butter yellow",
    price: 280,
    image: "/pets/py6.webp",
    tagline: "Smooth, buttery and easy-going",
    temperament: ["Relaxed", "Steady feeder", "Beginner-friendly"],
    description:
      "Butter is a relaxed albino pastel with soft yellow tones. He is easy to care for and a lovely choice for a first-time keeper.",
    facts: pythonFacts("~60 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "clementine-albino-ball-python",
    name: "Clementine",
    species: "python",
    breed: "Albino Enchi Ball Python",
    sex: "Female",
    age: "8 months",
    colour: "Orange and cream",
    price: 350,
    image: "/pets/py7.webp",
    tagline: "Citrus colours, calm temperament",
    temperament: ["Calm", "Great feeder", "Gentle"],
    description:
      "Clementine has warm orange highlights and a gentle nature. She feeds well and is comfortable being handled.",
    facts: pythonFacts("~65 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "petal-pink-albino-ball-python",
    name: "Petal",
    species: "python",
    breed: "Pink Lavender Albino Ball Python",
    sex: "Female",
    age: "6 months",
    colour: "Pink and cream",
    price: 460,
    image: "/pets/py8.webp",
    tagline: "Blush-pink and beautifully patterned",
    temperament: ["Docile", "Curious", "Easy to handle"],
    description:
      "Petal has a soft blush-pink colour that is rare and lovely. She is relaxed and inquisitive and makes a stunning display snake.",
    facts: pythonFacts("~55 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
  {
    slug: "mango-albino-ball-python",
    name: "Mango",
    species: "python",
    breed: "Albino Clown Ball Python",
    sex: "Male",
    age: "7 months",
    colour: "Mango yellow and pink",
    price: 400,
    image: "/pets/py9.webp",
    tagline: "Tropical colours, chilled nature",
    temperament: ["Calm", "Steady feeder", "Gentle"],
    description:
      "Mango shows bold yellow patterning over a pink base. He is chilled, feeds well and loves to explore during handling.",
    facts: pythonFacts("~60 cm"),
    sample: true,
    popularity: { headline: "One of the most popular pet snakes", detail: "Ball pythons are a favourite pet snake thanks to their calm nature and manageable size, and albino morphs are among the best known." },
  },
];

export const getPet = (slug: string) => PETS.find((p) => p.slug === slug);
export const petsBySpecies = (s: Species) => PETS.filter((p) => p.species === s);
export const categoryFor = (s: Species) => CATEGORIES.find((c) => c.species === s)!;
export const HAS_SAMPLE_LISTINGS = PETS.some((p) => p.sample);
