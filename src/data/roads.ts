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
  lat: number;
  lng: number;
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
  { id: "lusaka", name: "Lusaka", province: "Lusaka", fuel: true, lat: -15.4167, lng: 28.2833 },
  { id: "kafue-town", name: "Kafue (town)", province: "Lusaka", fuel: true, lat: -15.7691, lng: 28.1814 },
  { id: "chirundu", name: "Chirundu", province: "Lusaka", fuel: true, lat: -16.0333, lng: 28.85 },
  { id: "lower-zambezi", name: "Lower Zambezi (Chiawa / Chongwe Gate)", province: "Lusaka", fuel: false, lat: -15.73, lng: 29.32 },
  { id: "siavonga", name: "Siavonga", province: "Southern", fuel: true, lat: -16.538, lng: 28.709 },
  { id: "choma", name: "Choma", province: "Southern", fuel: true, lat: -16.8065, lng: 26.9531 },
  { id: "livingstone", name: "Livingstone", province: "Southern", fuel: true, lat: -17.8419, lng: 25.8543 },
  { id: "kazungula", name: "Kazungula", province: "Southern", fuel: true, lat: -17.78, lng: 25.27 },
  { id: "sesheke", name: "Sesheke", province: "Western", fuel: true, lat: -17.4758, lng: 24.2961 },
  { id: "senanga", name: "Senanga", province: "Western", fuel: true, lat: -16.1167, lng: 23.2667 },
  { id: "mongu", name: "Mongu", province: "Western", fuel: true, lat: -15.2484, lng: 23.1274 },
  { id: "kalabo", name: "Kalabo", province: "Western", fuel: false, lat: -14.97, lng: 22.68 },
  { id: "liuwa", name: "Liuwa Plain National Park", province: "Western", fuel: false, lat: -14.4, lng: 22.6 },
  { id: "mumbwa", name: "Mumbwa", province: "Central", fuel: true, lat: -14.9833, lng: 27.0667 },
  { id: "kafue-np", name: "Kafue National Park (Hook Bridge)", province: "Central", fuel: false, lat: -14.93, lng: 25.92 },
  { id: "kabwe", name: "Kabwe", province: "Central", fuel: true, lat: -14.4469, lng: 28.4464 },
  { id: "kapiri", name: "Kapiri Mposhi", province: "Central", fuel: true, lat: -13.9709, lng: 28.6699 },
  { id: "ndola", name: "Ndola", province: "Copperbelt", fuel: true, lat: -12.9587, lng: 28.6366 },
  { id: "kitwe", name: "Kitwe", province: "Copperbelt", fuel: true, lat: -12.8024, lng: 28.2132 },
  { id: "solwezi", name: "Solwezi", province: "North-Western", fuel: true, lat: -12.1833, lng: 26.4 },
  { id: "serenje", name: "Serenje", province: "Central", fuel: true, lat: -13.2325, lng: 30.2352 },
  { id: "kasanka", name: "Kasanka National Park", province: "Central", fuel: false, lat: -12.58, lng: 30.25 },
  { id: "mpika", name: "Mpika", province: "Muchinga", fuel: true, lat: -11.8343, lng: 31.4529 },
  { id: "shiwa", name: "Shiwa Ng'andu", province: "Muchinga", fuel: false, lat: -11.19, lng: 31.73 },
  { id: "kasama", name: "Kasama", province: "Northern", fuel: true, lat: -10.2129, lng: 31.1808 },
  { id: "mbala", name: "Mbala", province: "Northern", fuel: true, lat: -8.84, lng: 31.37 },
  { id: "mpulungu", name: "Mpulungu (Lake Tanganyika)", province: "Northern", fuel: true, lat: -8.7629, lng: 31.1141 },
  { id: "nyimba", name: "Nyimba", province: "Eastern", fuel: true, lat: -14.556, lng: 30.81 },
  { id: "petauke", name: "Petauke", province: "Eastern", fuel: true, lat: -14.25, lng: 31.32 },
  { id: "kaoma", name: "Kaoma", province: "Western", fuel: true, lat: -14.8, lng: 24.8 },
  { id: "chingola", name: "Chingola", province: "Copperbelt", fuel: true, lat: -12.53, lng: 27.85 },
  { id: "monze", name: "Monze", province: "Southern", fuel: true, lat: -16.28, lng: 27.48 },
  { id: "chipata", name: "Chipata", province: "Eastern", fuel: true, lat: -13.6333, lng: 32.65 },
  { id: "mfuwe", name: "Mfuwe (South Luangwa)", province: "Eastern", fuel: true, lat: -13.08, lng: 31.8 },
];

export const EDGES: RoadEdge[] = [
  { a: "lusaka", b: "kafue-town", km: 45, surface: "tar" },
  { a: "kafue-town", b: "chirundu", km: 95, surface: "tar", note: "Kafue escarpment — slow trucks" },
  { a: "chirundu", b: "lower-zambezi", km: 65, surface: "gravel" },
  { a: "lusaka", b: "lower-zambezi", km: 160, surface: "4x4", seasonal: true, note: "Leopards Hill escarpment route — 4x4 only, dry season" },
  { a: "kafue-town", b: "siavonga", km: 145, surface: "tar" },
  { a: "kafue-town", b: "monze", km: 160, surface: "tar", note: "Via Mazabuka" },
  { a: "monze", b: "choma", km: 85, surface: "tar" },
  { a: "choma", b: "livingstone", km: 190, surface: "tar" },
  { a: "livingstone", b: "kazungula", km: 65, surface: "tar" },
  { a: "kazungula", b: "sesheke", km: 130, surface: "tar" },
  { a: "sesheke", b: "senanga", km: 200, surface: "tar" },
  { a: "senanga", b: "mongu", km: 110, surface: "tar" },
  { a: "mongu", b: "kalabo", km: 75, surface: "tar" },
  { a: "kalabo", b: "liuwa", km: 25, surface: "4x4", seasonal: true, note: "Sandy tracks; floodplain impassable in the wet season" },
  { a: "lusaka", b: "mumbwa", km: 150, surface: "tar" },
  { a: "mumbwa", b: "kafue-np", km: 120, surface: "tar" },
  { a: "kafue-np", b: "kaoma", km: 150, surface: "tar" },
  { a: "kaoma", b: "mongu", km: 170, surface: "tar" },
  { a: "lusaka", b: "kabwe", km: 140, surface: "tar" },
  { a: "kabwe", b: "kapiri", km: 60, surface: "tar" },
  { a: "kapiri", b: "ndola", km: 120, surface: "tar" },
  { a: "ndola", b: "kitwe", km: 60, surface: "tar" },
  { a: "kitwe", b: "chingola", km: 50, surface: "tar" },
  { a: "chingola", b: "solwezi", km: 170, surface: "tar" },
  { a: "kapiri", b: "serenje", km: 210, surface: "tar" },
  { a: "serenje", b: "kasanka", km: 55, surface: "gravel" },
  { a: "serenje", b: "mpika", km: 240, surface: "tar" },
  { a: "mpika", b: "shiwa", km: 90, surface: "gravel" },
  { a: "mpika", b: "kasama", km: 210, surface: "tar" },
  { a: "kasama", b: "mbala", km: 160, surface: "tar" },
  { a: "mbala", b: "mpulungu", km: 40, surface: "tar" },
  { a: "lusaka", b: "nyimba", km: 310, surface: "tar", note: "Great East Road via Luangwa Bridge" },
  { a: "nyimba", b: "petauke", km: 90, surface: "tar" },
  { a: "petauke", b: "chipata", km: 170, surface: "tar" },
  { a: "chipata", b: "mfuwe", km: 130, surface: "tar" },
  { a: "mpika", b: "mfuwe", km: 250, surface: "4x4", seasonal: true, note: "Muchinga escarpment — dry season, 4x4 only" },
];

export const SPEED_KMH: Record<Surface, number> = { tar: 75, gravel: 45, "4x4": 25 };
/** Extra fuel used on rough surfaces relative to tar. */
export const SURFACE_FUEL_FACTOR: Record<Surface, number> = { tar: 1, gravel: 1.15, "4x4": 1.35 };

export const nodeById = (id: string) => NODES.find((n) => n.id === id);
