// Central, editable settings. In production these come from the database /
// an admin screen (exchange rate from Bank of Zambia, fuel from ERB).
import type { Province } from "./types";

export const BRAND = {
  name: "Tour Zambia",
  tagline: "Plan, stay and explore — all of Zambia in one place",
  parentSite: "https://www.zambiatourism.com/",
  /** Logo for the page-to-page loading screen: a 600px copy of the official
   *  "Zambia Moves You" artwork (public/brand/zambia-moves-you.png), kept small
   *  so it loads fast on mobile data. Falls back to the small header logo. */
  loadingLogo: "/brand/zambia-moves-you-600.png",
  fallbackLogo: "/brand/zambia-moves-you-128.png",
};

/** USD → ZMW, used ONLY to show approximate Kwacha for USD-priced listings. */
export const EXCHANGE = {
  usdToZmw: 26.5, // PLACEHOLDER — replace with current Bank of Zambia mid-rate
  asOf: "2026-12-01",
  source: "Placeholder rate (update from Bank of Zambia)",
};

/** Pump prices in ZMW per litre. ERB reviews prices monthly; remote provinces pay more. */
export const FUEL = {
  effectiveFrom: "2026-12-01",
  source: "PLACEHOLDER — replace with the current Energy Regulation Board (ERB) price schedule",
  base: { petrol: 31.0, diesel: 29.5 },
  provinceAdjustment: {
    Lusaka: 0,
    Copperbelt: 0,
    Central: 0.25,
    Southern: 0.3,
    Eastern: 0.6,
    "North-Western": 0.8,
    Muchinga: 0.9,
    Northern: 1.0,
    Luapula: 1.1,
    Western: 1.2,
  } satisfies Record<Province, number>,
};

export type FuelType = "petrol" | "diesel";

export function fuelPrice(type: FuelType, province: Province): number {
  return +(FUEL.base[type] + FUEL.provinceAdjustment[province]).toFixed(2);
}

export interface VehiclePreset {
  id: string;
  label: string;
  fuel: FuelType;
  litresPer100km: number; // on tar
  tankLitres: number;
}

export const VEHICLES: VehiclePreset[] = [
  { id: "sedan", label: "Small car / sedan", fuel: "petrol", litresPer100km: 6.5, tankLitres: 45 },
  { id: "suv", label: "SUV / crossover", fuel: "petrol", litresPer100km: 9, tankLitres: 60 },
  { id: "pickup", label: "Double-cab pickup", fuel: "diesel", litresPer100km: 10.5, tankLitres: 80 },
  { id: "4x4", label: "4x4 safari vehicle (e.g. Land Cruiser)", fuel: "diesel", litresPer100km: 13, tankLitres: 90 },
  { id: "minibus", label: "Minibus / Quantum", fuel: "diesel", litresPer100km: 12, tankLitres: 70 },
];

/** Maps use Google Maps when a browser API key is set (see README), and fall
 *  back to OpenStreetMap (Leaflet) when there's no key or Google fails to load. */
export const GOOGLE_MAPS = {
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
  /** A Map ID from Google Cloud (needed for custom markers). DEMO_MAP_ID is Google's test ID. */
  mapId: process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID",
};

/** OpenStreetMap fallback tiles. */
export const MAP = {
  tileUrl: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  zambiaBounds: [[-18.1, 21.9], [-8.2, 33.7]] as [[number, number], [number, number]],
};

export const RAINY_MONTHS = [11, 12, 1, 2, 3, 4];
