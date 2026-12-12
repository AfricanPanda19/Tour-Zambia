// Destination categories. Each has its own page at /destinations/<slug>.
// `id` is the stable key stored on destinations (and used by the map's ?category=);
// `slug` is the public URL. Slugs must never clash with a destination's slug.
export const DESTINATION_CATEGORIES = [
  {
    id: "cities", slug: "major-cities", label: "Major Cities", icon: "🏙️", gradient: ["#f07c12", "#f7a94b"],
    description: "Zambia's cities and main towns, from Lusaka and Livingstone to the Copperbelt. Use them as bases for shopping, culture and fuel stops on longer road trips.",
  },
  {
    id: "waterfalls", slug: "waterfalls", label: "Waterfalls", icon: "💧", gradient: ["#0b6e8a", "#41b3c9"],
    description: "Zambia's 14 waterfalls: 5 major and 9 minor. They range from Victoria Falls, the largest curtain of falling water on Earth, to quiet falls tucked away in the north.",
  },
  {
    id: "national-parks", slug: "national-parks", label: "National Parks", icon: "🦁", gradient: ["#5b7d1f", "#9cc04a"],
    description: "All 20 of Zambia's national parks, from famous safari country like South Luangwa and Lower Zambezi to remote wilderness only reachable by 4x4.",
  },
  {
    id: "ceremonies-culture", slug: "traditional-ceremonies", label: "Traditional Ceremonies & Cultural Homes", icon: "🥁", gradient: ["#6b2f8a", "#a865c9"],
    description: "Zambia's best-known traditional ceremonies, plus the towns and places where its cultures are celebrated. Use the ceremonies calendar to plan by month.",
  },
  {
    id: "lakes-rivers", slug: "lakes-and-rivers", label: "Lakes and Rivers", icon: "🛶", gradient: ["#1565a8", "#4d9de0"],
    description: "Great lakes, mighty rivers and wetlands, from Lake Tanganyika and Kariba to the Zambezi, Kafue and Luangwa. Good for fishing, boating and birding.",
  },
  {
    id: "heritage-museums", slug: "heritage-sites-and-museums", label: "National Heritage Sites and Museums", icon: "🏛️", gradient: ["#7a3b1f", "#c06a40"],
    description: "Rock art, monuments, historic towns and museums that tell Zambia's story, from early humans at Kalambo Falls to the colonial era and independence.",
  },
] as const;

export type DestinationCategory = (typeof DESTINATION_CATEGORIES)[number]["id"];
export type CategoryInfo = (typeof DESTINATION_CATEGORIES)[number];

export const categoryById = (id: string) => DESTINATION_CATEGORIES.find((c) => c.id === id);
export const categoryBySlug = (slug: string) => DESTINATION_CATEGORIES.find((c) => c.slug === slug);
export const categoryHref = (id: string) => `/destinations/${categoryById(id)?.slug ?? ""}`;
