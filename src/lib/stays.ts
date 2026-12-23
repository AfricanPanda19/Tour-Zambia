// Accommodation listings: the seed data plus anything collected by scripts/scrape.ts.
// Shared by the website and the Android app.
import { ACCOMMODATION } from "@/data/accommodation";
import scraped from "@/data/scraped.json";
import { slugify } from "@/data/helpers";
import type { Accommodation, AccommodationType, Tier } from "./types";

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

export const STAYS = mergeScraped(ACCOMMODATION);
