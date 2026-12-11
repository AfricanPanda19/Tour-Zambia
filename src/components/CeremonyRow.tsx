import Link from "next/link";
import type { Ceremony, Destination } from "@/lib/types";

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** One ceremony from the Ministry of Tourism calendar. */
export function CeremonyRow({ c, page, near, as: Tag = "li" }: { c: Ceremony; page?: Destination; near?: Destination; as?: "li" | "div" }) {
  return (
    <Tag className="card flex items-start gap-3 p-4 hover:shadow-sm">
      <div className="w-14 shrink-0 rounded-xl bg-brand-orange-light py-2 text-center text-xs font-bold uppercase text-brand-orange-dark">
        {c.month ? MONTHS[c.month - 1].slice(0, 3) : "TBC"}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-bold leading-snug">
          {page ? <Link href={`/destinations/${page.slug}`} className="text-brand-green hover:underline">{c.name} ★</Link> : c.name}
        </p>
        <p className="mt-0.5 text-sm text-gray-600">{c.people} people · {c.chief}</p>
        <p className="mt-0.5 text-xs text-gray-500">
          {c.district} district, {c.province} Province
          {near && <> · near <Link href={`/destinations/${near.slug}`} className="font-medium text-brand-green hover:underline">{near.name}</Link></>}
        </p>
      </div>
    </Tag>
  );
}
