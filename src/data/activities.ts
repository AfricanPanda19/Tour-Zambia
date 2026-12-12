// Activity types shown in the header's Activities menu and on /activities.
export const ACTIVITY_ITEMS = [
  { href: "/tours", label: "Tours & activities", icon: "🦒", gradient: ["#5b7d1f", "#9cc04a"], description: "Safaris, rafting, fishing, scenic flights, culture and city tours from Zambian operators." },
  { href: "/ceremonies", label: "Traditional ceremonies", icon: "🥁", gradient: ["#6b2f8a", "#a865c9"], description: "Zambia's annual traditional ceremonies by month and province, from the Ministry of Tourism calendar." },
] as const;
