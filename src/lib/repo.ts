// Data access layer. Pages only talk to these functions, so the seed files can
// later be swapped for a database (e.g. Supabase/Postgres) without touching UI.
// Functions are async on purpose, to match that future.
import { ACCOMMODATION } from "@/data/accommodation";
import { DESTINATIONS } from "@/data/destinations";
import { LOGISTICS } from "@/data/logistics";
import { CEREMONIES } from "@/data/ceremonies";
import { OPERATORS, TOURS } from "@/data/tours";
import scraped from "@/data/scraped.json";
import { slugify } from "@/data/helpers";
import { categoryById } from "@/data/categories";
import { destinationImage } from "./images";
import type { Ceremony, Destination, Province } from "./types";
import type { Accommodation, AccommodationType, LogisticsKind, Tier, TourCategory } from "./types";

/** Shape written by scripts/scrape.ts. */
export interface ScrapedRecord {
  name: string;
  destinationId: string;
  kind: "accommodation";
  type?: AccommodationType;
  tier?: Tier;
  summary?: string;
  website?: string;
  phone?: string;
  email?: string;
  lat?: number;
  lng?: number;
  sourceUrl: string;
  scrapedAt: string;
}

/** Merge scraped public data into the seed: fill gaps on known listings, add new ones. */
function mergeScraped(base: Accommodation[]): Accommodation[] {
  const out = base.map((a) => ({ ...a, contact: { ...a.contact } }));
  for (const r of scraped as ScrapedRecord[]) {
    const existing = out.find((a) => slugify(a.name) === slugify(r.name));
    const contact = { website: r.website, phone: r.phone, email: r.email };
    const coordinates = r.lat != null && r.lng != null ? { lat: r.lat, lng: r.lng } : undefined;
    if (existing) {
      existing.contact = { ...existing.contact, ...strip(contact) };
      existing.coordinates ??= coordinates;
      existing.source = "scraped";
    } else {
      const slug = slugify(r.name);
      out.push({
        kind: "accommodation", id: `acc-${slug}`, slug, name: r.name, destinationId: r.destinationId,
        type: r.type ?? "lodge", tier: r.tier ?? "mid", summary: r.summary ?? "", amenities: [],
        contact: strip(contact), coordinates, booking: { mode: "enquiry" }, source: "scraped", verified: false,
      });
    }
  }
  return out;
}
const strip = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v)) as T;

const STAYS = mergeScraped(ACCOMMODATION);

/** Adds the photo, if one exists, so pages only deal with `d.image`. */
const withImage = (d: Destination): Destination => {
  const image = destinationImage(d);
  return image ? { ...d, image } : d;
};

export async function getDestinations(category?: string) {
  return (category ? DESTINATIONS.filter((d) => d.categories.some((c) => c === category)) : DESTINATIONS).map(withImage);
}
export async function getDestination(slugOrId: string) {
  const d = DESTINATIONS.find((d) => d.slug === slugOrId || d.id === slugOrId);
  return d ? withImage(d) : null;
}

export interface StayFilters { destination?: string; type?: string; tier?: string; maxZmw?: number }
export async function getStays(f: StayFilters = {}) {
  const { toZmw } = await import("./currency");
  return STAYS.filter((s) =>
    (!f.destination || s.destinationId === f.destination) &&
    (!f.type || s.type === f.type) &&
    (!f.tier || s.tier === f.tier) &&
    (!f.maxZmw || (s.priceFrom ? toZmw(s.priceFrom) <= f.maxZmw : true)));
}
export async function getStay(slug: string) { return STAYS.find((s) => s.slug === slug) ?? null; }

export async function getOperators(destination?: string) {
  return OPERATORS.filter((o) => !destination || o.destinationId === destination);
}
export async function getOperator(slugOrId: string) {
  return OPERATORS.find((o) => o.slug === slugOrId || o.id === slugOrId) ?? null;
}

export interface TourFilters { destination?: string; category?: string; operatorId?: string }
export async function getTours(f: TourFilters = {}) {
  return TOURS.filter((t) =>
    (!f.destination || t.destinationId === f.destination) &&
    (!f.category || t.category === (f.category as TourCategory)) &&
    (!f.operatorId || t.operatorId === f.operatorId));
}
export async function getTour(slug: string) { return TOURS.find((t) => t.slug === slug) ?? null; }

export async function getLogistics(f: { area?: string; service?: string } = {}) {
  return LOGISTICS.filter((l) =>
    (!f.area || l.serviceAreas.includes(f.area)) &&
    (!f.service || l.services.includes(f.service as LogisticsKind)));
}

export async function search(q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return { destinations: [], ceremonies: [], stays: [], tours: [], operators: [], logistics: [] };
  const hit = (...fields: (string | undefined)[]) => fields.some((f) => f?.toLowerCase().includes(needle));
  return {
    destinations: DESTINATIONS.filter((d) => hit(d.name, d.tagline, d.province, ...d.highlights, ...d.categories.map((c) => categoryById(c)?.label))).map(withImage),
    ceremonies: CEREMONIES.filter((c) => hit(c.name, c.people, c.chief, c.district, c.province)),
    stays: STAYS.filter((s) => hit(s.name, s.summary, s.type, destName(s.destinationId))),
    tours: TOURS.filter((t) => hit(t.name, t.summary, t.category, destName(t.destinationId))),
    operators: OPERATORS.filter((o) => hit(o.name, o.summary, destName(o.destinationId))),
    logistics: LOGISTICS.filter((l) => hit(l.name, l.summary, ...l.services)),
  };
}

export const destName = (id: string) => DESTINATIONS.find((d) => d.id === id)?.name ?? id;

// ---------- Traditional ceremonies ----------

export async function getCeremonies(f: { month?: number; province?: Province } = {}): Promise<Ceremony[]> {
  return CEREMONIES.filter((c) => (f.month == null || c.month === f.month) && (!f.province || c.province === f.province))
    .sort((a, b) => (a.month ?? 13) - (b.month ?? 13) || a.province.localeCompare(b.province) || a.name.localeCompare(b.name));
}

/** Ceremonies featured at, or held near, a destination. */
export async function getCeremoniesFor(destinationId: string): Promise<Ceremony[]> {
  return (await getCeremonies()).filter((c) => c.destinationId === destinationId || c.near === destinationId);
}
