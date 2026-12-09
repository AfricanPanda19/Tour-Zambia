// Simplified national road network for route, drive-time and fuel estimates.
// Distances are approximate road km and should be validated against a routing
// engine (OSRM / Mapbox) before production.
import type { Province } from "@/lib/types";

export type Surface = "tar" | "gravel" | "4x4";

export interface RoadNode {
  id: string;
  name: string;
  province: Province;
  fuel: boolean; // reliable fuel available here
}

export interface RoadEdge {
  a: string;
  b: string;
  km: number;
  surface: Surface;
  /** Impassable or not advised in the rainy season (Nov–Apr). */
  seasonal?: boolean;
  note?: string;
}

export const NODES: RoadNode[] = [
  { id: "lusaka", name: "Lusaka", province: "Lusaka", fuel: true },
  { id: "kafue-town", name: "Kafue (town)", province: "Lusaka", fuel: true },
  { id: "chirundu", name: "Chirundu", province: "Lusaka", fuel: true },
  { id: "lower-zambezi", name: "Lower Zambezi (Chiawa / Chongwe Gate)", province: "Lusaka", fuel: false },
  { id: "siavonga", name: "Siavonga", province: "Southern", fuel: true },
  { id: "choma", name: "Choma", province: "Southern", fuel: true },
  { id: "livingstone", name: "Livingstone", province: "Southern", fuel: true },
  { id: "kazungula", name: "Kazungula", province: "Southern", fuel: true },
  { id: "sesheke", name: "Sesheke", province: "Western", fuel: true },
  { id: "senanga", name: "Senanga", province: "Western", fuel: true },
  { id: "mongu", name: "Mongu", province: "Western", fuel: true },
  { id: "kalabo", name: "Kalabo", province: "Western", fuel: false },
  { id: "liuwa", name: "Liuwa Plain National Park", province: "Western", fuel: false },
  { id: "mumbwa", name: "Mumbwa", province: "Central", fuel: true },
  { id: "kafue-np", name: "Kafue National Park (Hook Bridge)", province: "Central", fuel: false },
  { id: "kabwe", name: "Kabwe", province: "Central", fuel: true },
  { id: "kapiri", name: "Kapiri Mposhi", province: "Central", fuel: true },
  { id: "ndola", name: "Ndola", province: "Copperbelt", fuel: true },
  { id: "kitwe", name: "Kitwe", province: "Copperbelt", fuel: true },
  { id: "solwezi", name: "Solwezi", province: "North-Western", fuel: true },
  { id: "serenje", name: "Serenje", province: "Central", fuel: true },
  { id: "kasanka", name: "Kasanka National Park", province: "Central", fuel: false },
  { id: "mpika", name: "Mpika", province: "Muchinga", fuel: true },
  { id: "shiwa", name: "Shiwa Ng'andu", province: "Muchinga", fuel: false },
  { id: "kasama", name: "Kasama", province: "Northern", fuel: true },
  { id: "mbala", name: "Mbala", province: "Northern", fuel: true },
  { id: "mpulungu", name: "Mpulungu (Lake Tanganyika)", province: "Northern", fuel: true },
  { id: "chipata", name: "Chipata", province: "Eastern", fuel: true },
  { id: "mfuwe", name: "Mfuwe (South Luangwa)", province: "Eastern", fuel: true },
];

export const EDGES: RoadEdge[] = [
  { a: "lusaka", b: "kafue-town", km: 45, surface: "tar" },
  { a: "kafue-town", b: "chirundu", km: 95, surface: "tar", note: "Kafue escarpment — slow trucks" },
  { a: "chirundu", b: "lower-zambezi", km: 65, surface: "gravel" },
  { a: "lusaka", b: "lower-zambezi", km: 160, surface: "4x4", seasonal: true, note: "Leopards Hill escarpment route — 4x4 only, dry season" },
  { a: "kafue-town", b: "siavonga", km: 145, surface: "tar" },
  { a: "kafue-town", b: "choma", km: 245, surface: "tar" },
  { a: "choma", b: "livingstone", km: 190, surface: "tar" },
  { a: "livingstone", b: "kazungula", km: 65, surface: "tar" },
  { a: "kazungula", b: "sesheke", km: 130, surface: "tar" },
  { a: "sesheke", b: "senanga", km: 200, surface: "tar" },
  { a: "senanga", b: "mongu", km: 110, surface: "tar" },
  { a: "mongu", b: "kalabo", km: 75, surface: "tar" },
  { a: "kalabo", b: "liuwa", km: 25, surface: "4x4", seasonal: true, note: "Sandy tracks; floodplain impassable in the wet season" },
  { a: "lusaka", b: "mumbwa", km: 150, surface: "tar" },
  { a: "mumbwa", b: "kafue-np", km: 120, surface: "tar" },
  { a: "kafue-np", b: "mongu", km: 320, surface: "tar" },
  { a: "lusaka", b: "kabwe", km: 140, surface: "tar" },
  { a: "kabwe", b: "kapiri", km: 60, surface: "tar" },
  { a: "kapiri", b: "ndola", km: 120, surface: "tar" },
  { a: "ndola", b: "kitwe", km: 60, surface: "tar" },
  { a: "kitwe", b: "solwezi", km: 220, surface: "tar" },
  { a: "kapiri", b: "serenje", km: 210, surface: "tar" },
  { a: "serenje", b: "kasanka", km: 55, surface: "gravel" },
  { a: "serenje", b: "mpika", km: 240, surface: "tar" },
  { a: "mpika", b: "shiwa", km: 90, surface: "gravel" },
  { a: "mpika", b: "kasama", km: 210, surface: "tar" },
  { a: "kasama", b: "mbala", km: 160, surface: "tar" },
  { a: "mbala", b: "mpulungu", km: 40, surface: "tar" },
  { a: "lusaka", b: "chipata", km: 570, surface: "tar", note: "Great East Road via Luangwa Bridge" },
  { a: "chipata", b: "mfuwe", km: 130, surface: "tar" },
  { a: "mpika", b: "mfuwe", km: 250, surface: "4x4", seasonal: true, note: "Muchinga escarpment — dry season, 4x4 only" },
];

export const SPEED_KMH: Record<Surface, number> = { tar: 75, gravel: 45, "4x4": 25 };
/** Extra fuel used on rough surfaces relative to tar. */
export const SURFACE_FUEL_FACTOR: Record<Surface, number> = { tar: 1, gravel: 1.15, "4x4": 1.35 };

export const nodeById = (id: string) => NODES.find((n) => n.id === id);
