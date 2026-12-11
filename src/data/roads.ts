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
  // Waterfall access (positions approximate; distances from zambiatourism.com where given)
  { id: "kanona", name: "Kanona", province: "Central", fuel: false, lat: -13.07, lng: 30.63 },
  { id: "kundalila", name: "Kundalila Falls", province: "Central", fuel: false, lat: -13.15, lng: 30.7 },
  { id: "kalambo", name: "Kalambo Falls", province: "Northern", fuel: false, lat: -8.597, lng: 31.243 },
  { id: "mporokoso", name: "Mporokoso", province: "Northern", fuel: false, lat: -9.37, lng: 30.12 },
  { id: "lumangwe", name: "Lumangwe Falls", province: "Northern", fuel: false, lat: -9.54, lng: 29.39 },
  { id: "kundabwika", name: "Kundabwika Falls", province: "Northern", fuel: false, lat: -9.22, lng: 29.3 },
  { id: "chishimba", name: "Chishimba Falls", province: "Northern", fuel: false, lat: -10.1, lng: 30.93 },
  { id: "kawambwa", name: "Kawambwa", province: "Luapula", fuel: true, lat: -9.79, lng: 29.08 },
  { id: "ntumbachushi", name: "Ntumbachushi Falls", province: "Luapula", fuel: false, lat: -9.85, lng: 28.95 },
  { id: "mansa", name: "Mansa", province: "Luapula", fuel: true, lat: -11.2, lng: 28.89 },
  { id: "mumbuluma", name: "Mumbuluma Falls", province: "Luapula", fuel: false, lat: -10.97, lng: 29.05 },
  { id: "chipoma", name: "Chipoma Falls", province: "Muchinga", fuel: false, lat: -10.75, lng: 31.85 },
  { id: "sioma", name: "Sioma (Ngonye Falls)", province: "Western", fuel: false, lat: -16.66, lng: 23.58 },
  { id: "mwinilunga", name: "Mwinilunga", province: "North-Western", fuel: true, lat: -11.74, lng: 24.43 },
  { id: "nyambwezi", name: "Nyambwezi Falls", province: "North-Western", fuel: false, lat: -11.9, lng: 24.55 },
  // National parks, lakes and towns from zambiatourism.com/destinations (positions approximate)
  { id: "blue-lagoon", name: "Blue Lagoon National Park", province: "Central", fuel: false, lat: -15.4937, lng: 27.4057 },
  { id: "lochinvar", name: "Lochinvar National Park", province: "Southern", fuel: false, lat: -15.9101, lng: 27.2512 },
  { id: "lusaka-np", name: "Lusaka National Park", province: "Lusaka", fuel: false, lat: -15.5, lng: 28.42 },
  { id: "samfya", name: "Samfya (Lake Bangweulu)", province: "Luapula", fuel: true, lat: -11.36, lng: 29.55 },
  { id: "luwingu", name: "Luwingu", province: "Northern", fuel: false, lat: -10.25, lng: 29.92 },
  { id: "isangano", name: "Isangano National Park", province: "Northern", fuel: false, lat: -10.95, lng: 30.35 },
  { id: "lavushi-manda", name: "Lavushi Manda National Park", province: "Muchinga", fuel: false, lat: -12.3, lng: 30.85 },
  { id: "lundazi", name: "Lundazi", province: "Eastern", fuel: true, lat: -12.29, lng: 33.17 },
  { id: "luambe", name: "Luambe National Park", province: "Eastern", fuel: false, lat: -12.5355, lng: 32.2427 },
  { id: "lukusuzi", name: "Lukusuzi National Park", province: "Eastern", fuel: false, lat: -12.85, lng: 32.75 },
  { id: "nyika", name: "Nyika Plateau (Zambia)", province: "Eastern", fuel: false, lat: -10.667, lng: 33.633 },
  { id: "north-luangwa", name: "North Luangwa (Mano Gate)", province: "Muchinga", fuel: false, lat: -11.9, lng: 32.2 },
  { id: "nchelenge", name: "Nchelenge (Lake Mweru)", province: "Luapula", fuel: true, lat: -9.35, lng: 28.73 },
  { id: "lusenga", name: "Lusenga Plains National Park", province: "Luapula", fuel: false, lat: -9.45, lng: 29.2 },
  { id: "mweru-wantipa", name: "Mweru Wantipa National Park", province: "Northern", fuel: false, lat: -8.7, lng: 29.6 },
  { id: "nsumbu", name: "Nsumbu National Park", province: "Northern", fuel: false, lat: -8.75, lng: 30.4167 },
  { id: "kabompo", name: "Kabompo", province: "North-Western", fuel: true, lat: -13.59, lng: 24.2 },
  { id: "west-lunga", name: "West Lunga National Park", province: "North-Western", fuel: false, lat: -12.9, lng: 24.6 },
  { id: "katete", name: "Katete", province: "Eastern", fuel: true, lat: -14.06, lng: 32.04 },
  { id: "zambezi-town", name: "Zambezi (town)", province: "North-Western", fuel: true, lat: -13.54, lng: 23.1 },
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
  { a: "sesheke", b: "sioma", km: 125, surface: "tar" },
  { a: "sioma", b: "senanga", km: 75, surface: "tar" },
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
  { a: "serenje", b: "kanona", km: 50, surface: "tar" },
  { a: "kanona", b: "mpika", km: 190, surface: "tar" },
  { a: "mpika", b: "shiwa", km: 90, surface: "gravel" },
  { a: "mpika", b: "kasama", km: 210, surface: "tar" },
  { a: "kasama", b: "mbala", km: 160, surface: "tar" },
  { a: "mbala", b: "mpulungu", km: 40, surface: "tar" },
  { a: "lusaka", b: "nyimba", km: 310, surface: "tar", note: "Great East Road via Luangwa Bridge" },
  { a: "nyimba", b: "petauke", km: 90, surface: "tar" },
  { a: "petauke", b: "katete", km: 85, surface: "tar" },
  { a: "katete", b: "chipata", km: 90, surface: "tar" },
  { a: "chipata", b: "mfuwe", km: 130, surface: "tar" },
  // Waterfall access
  { a: "kanona", b: "kundalila", km: 14, surface: "gravel", note: "East of the Great North Road near Kanona" },
  { a: "mbala", b: "kalambo", km: 33, surface: "gravel" },
  { a: "kasama", b: "mporokoso", km: 160, surface: "tar" },
  { a: "mporokoso", b: "lumangwe", km: 95, surface: "gravel", note: "9 km detour off the Kawambwa–Mporokoso road" },
  { a: "lumangwe", b: "kawambwa", km: 75, surface: "gravel" },
  { a: "mporokoso", b: "kundabwika", km: 95, surface: "gravel", seasonal: true, note: "Remote; 4x4 advised" },
  { a: "kasama", b: "chishimba", km: 33, surface: "gravel" },
  { a: "kawambwa", b: "ntumbachushi", km: 15, surface: "gravel", note: "Between Kawambwa and Mwansabombwe (Kazembe)" },
  { a: "serenje", b: "samfya", km: 290, surface: "tar" },
  { a: "samfya", b: "mansa", km: 75, surface: "tar" },
  { a: "mansa", b: "kawambwa", km: 170, surface: "tar" },
  { a: "mansa", b: "mumbuluma", km: 33, surface: "gravel" },
  { a: "mpika", b: "chipoma", km: 135, surface: "tar", note: "Turn west off the Great North Road about 24 km south of the Chinsali turn-off (Two Leopards)" },
  { a: "solwezi", b: "mwinilunga", km: 290, surface: "tar" },
  { a: "mwinilunga", b: "nyambwezi", km: 25, surface: "gravel", note: "Directions unconfirmed — check locally" },
  // National parks, lakes and towns
  { a: "lusaka", b: "blue-lagoon", km: 120, surface: "gravel", note: "Mumbwa road, then gravel south onto the Kafue Flats" },
  { a: "monze", b: "lochinvar", km: 48, surface: "gravel" },
  { a: "lusaka", b: "lusaka-np", km: 25, surface: "tar", note: "Leopards Hill Road and Chifwema Road" },
  { a: "kasama", b: "luwingu", km: 165, surface: "tar" },
  { a: "luwingu", b: "isangano", km: 80, surface: "4x4", seasonal: true, note: "No maintained roads; go with a guide" },
  { a: "kanona", b: "lavushi-manda", km: 110, surface: "gravel", note: "Turn off the Great North Road; check the route with the Kasanka Trust" },
  { a: "chipata", b: "lundazi", km: 180, surface: "tar" },
  { a: "mfuwe", b: "luambe", km: 70, surface: "4x4", seasonal: true, note: "Through the Nsefu sector to Chakolwa Gate" },
  { a: "lundazi", b: "luambe", km: 120, surface: "4x4", seasonal: true, note: "To Chipuka Gate" },
  { a: "lundazi", b: "lukusuzi", km: 70, surface: "4x4", seasonal: true, note: "Poor track off the Chipata–Lundazi road" },
  { a: "lundazi", b: "nyika", km: 210, surface: "4x4", seasonal: true, note: "Long, rough route; check conditions (often easier from Malawi)" },
  { a: "mpika", b: "north-luangwa", km: 120, surface: "4x4", seasonal: true, note: "Down the Muchinga escarpment to Mano Gate" },
  { a: "kawambwa", b: "nchelenge", km: 95, surface: "tar" },
  { a: "kawambwa", b: "lusenga", km: 50, surface: "gravel" },
  { a: "nchelenge", b: "mweru-wantipa", km: 150, surface: "4x4", seasonal: true, note: "Via Mununga and Nkoshya" },
  { a: "mporokoso", b: "mweru-wantipa", km: 130, surface: "4x4", seasonal: true, note: "Via Mukunsa" },
  { a: "mporokoso", b: "nsumbu", km: 190, surface: "gravel", seasonal: true, note: "Usually reliable from about June" },
  { a: "solwezi", b: "kabompo", km: 300, surface: "tar" },
  { a: "kabompo", b: "zambezi-town", km: 150, surface: "tar", note: "Check road condition locally" },
  { a: "kabompo", b: "west-lunga", km: 80, surface: "4x4", seasonal: true },
  { a: "mpika", b: "mfuwe", km: 250, surface: "4x4", seasonal: true, note: "Muchinga escarpment — dry season, 4x4 only" },
];

export const SPEED_KMH: Record<Surface, number> = { tar: 75, gravel: 45, "4x4": 25 };
/** Extra fuel used on rough surfaces relative to tar. */
export const SURFACE_FUEL_FACTOR: Record<Surface, number> = { tar: 1, gravel: 1.15, "4x4": 1.35 };

export const nodeById = (id: string) => NODES.find((n) => n.id === id);
