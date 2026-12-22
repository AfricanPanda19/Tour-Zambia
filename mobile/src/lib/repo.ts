// Data access for the app. The data itself is shared with the website (../src/data),
// so places, roads and ceremonies are always the same on both.
import { DESTINATIONS } from "@/data/destinations";
import { categoryById } from "@/data/categories";
import type { Destination } from "@/lib/types";
import { PHOTOS } from "~/data/images.generated";

export const destinationBySlug = (slug: string) => DESTINATIONS.find((d) => d.slug === slug || d.id === slug);
export const destinationById = (id: string) => DESTINATIONS.find((d) => d.id === id);
export const inCategory = (categoryId: string) => DESTINATIONS.filter((d) => d.categories.some((c) => c === categoryId));

/** The photo for a place, if one has been added to public/images/<type>/. */
export function photoFor(d: Destination): number | undefined {
  for (const c of d.categories) {
    const folder = categoryById(c)?.slug;
    if (!folder) continue;
    const hit = PHOTOS[`${folder}/${d.slug.toLowerCase()}`] ?? PHOTOS[`${folder}/${d.id.toLowerCase()}`];
    if (hit) return hit;
  }
  return undefined;
}
