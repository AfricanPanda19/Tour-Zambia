// The sections of the Planner, used by the website (header menu and /planner)
// and the Android app (Planner tab).
export const PLANNER_ITEMS = [
  { id: "trip", href: "/plan", label: "Trip planner", icon: "🗺️", gradient: ["#1a7f3c", "#4fb06d"], description: "Choose your stops and nights and get the route, driving days, season warnings, places to stay and a rough budget." },
  { id: "fuel", href: "/fuel", label: "Fuel calculator", icon: "⛽", gradient: ["#f07c12", "#f7a94b"], description: "Distance, drive time and fuel cost in Kwacha between towns and destinations." },
  { id: "transport", href: "/logistics", label: "Transport providers", icon: "🚙", gradient: ["#1565a8", "#4d9de0"], description: "Car and 4x4 hire, intercity buses, domestic flights, charters and transfers." },
  { id: "operators", href: "/operators", label: "Tour operators", icon: "🧭", gradient: ["#5b7d1f", "#9cc04a"], description: "Zambian tour operators and the safaris and activities they run." },
  { id: "contacts", href: "/contacts", label: "Important contacts", icon: "📞", gradient: ["#7a3b1f", "#c06a40"], description: "Emergency, road safety, immigration and tourism numbers to save before you travel." },
] as const;
