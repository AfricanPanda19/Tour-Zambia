// Destination categories used by the filter on /destinations.
export const DESTINATION_CATEGORIES = [
  { id: "cities", label: "Major Cities", icon: "🏙️" },
  { id: "waterfalls", label: "Waterfalls", icon: "💧" },
  { id: "national-parks", label: "National Parks", icon: "🦁" },
  { id: "ceremonies-culture", label: "Traditional Ceremonies & Cultural Homes", icon: "🥁" },
  { id: "lakes-rivers", label: "Lakes and Rivers", icon: "🛶" },
  { id: "heritage-museums", label: "National Heritage Sites and Museums", icon: "🏛️" },
] as const;

export type DestinationCategory = (typeof DESTINATION_CATEGORIES)[number]["id"];

export const categoryById = (id: string) => DESTINATION_CATEGORIES.find((c) => c.id === id);
