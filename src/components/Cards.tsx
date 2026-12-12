import Image from "next/image";
import Link from "next/link";
import type { Accommodation, Destination, LogisticsProvider, Operator, Tour } from "@/lib/types";
import { PriceTag } from "./PriceTag";
import { DemoBadge } from "./DemoBadge";
import { DESTINATIONS } from "@/data/destinations";

const dest = (id: string) => DESTINATIONS.find((d) => d.id === id);

/** Card/hero artwork: the destination's photo when it has one, else a gradient with an emoji. */
export function Visual({ gradient, icon, className = "h-36", image, alt = "", sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw", priority = false }: {
  gradient: [string, string]; icon: string; className?: string; image?: string; alt?: string; sizes?: string; priority?: boolean;
}) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}>
      {image ? (
        <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <>
          <svg className="absolute inset-x-0 bottom-0 w-full text-white/20" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 40c60-25 110-25 170 0s120 25 230-10v30H0z" fill="currentColor" /></svg>
          <span className="text-5xl drop-shadow-sm">{icon}</span>
        </>
      )}
    </div>
  );
}

export function DestinationCard({ d }: { d: Destination }) {
  return (
    <Link href={`/destinations/${d.slug}`} className="card group block overflow-hidden">
      <div className="relative">
        <Visual gradient={d.gradient} icon={d.icon} image={d.image} alt={d.name} />
        {d.significance === "major" && <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-orange-dark">★ Major</span>}
      </div>
      <div className="p-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-brand-orange">{d.province} Province</div>
        <h3 className="mt-0.5 font-bold group-hover:text-brand-green">{d.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-gray-600">{d.tagline}</p>
      </div>
    </Link>
  );
}

export function StayCard({ s }: { s: Accommodation }) {
  const d = dest(s.destinationId);
  return (
    <Link href={`/stay/${s.slug}`} className="card group flex flex-col overflow-hidden">
      {d && <Visual gradient={d.gradient} icon={stayIcon(s.type)} className="h-28" />}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="chip capitalize">{s.type}</span>
          <DemoBadge source={s.source} verified={s.verified} />
        </div>
        <h3 className="mt-2 font-bold group-hover:text-brand-green">{s.name}</h3>
        <p className="text-xs text-gray-500">{d?.name}</p>
        <p className="mt-1 line-clamp-2 text-sm text-gray-600">{s.summary}</p>
        <div className="mt-auto pt-3"><PriceTag price={s.priceFrom} /></div>
      </div>
    </Link>
  );
}

export function TourCard({ t, operator }: { t: Tour; operator?: Operator | null }) {
  return (
    <Link href={`/tours/${t.slug}`} className="card group flex flex-col p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="chip-orange capitalize">{t.category.replace("-", " ")}</span>
        <span className="text-xs text-gray-500">{t.duration}</span>
      </div>
      <h3 className="mt-2 font-bold group-hover:text-brand-green">{t.name}</h3>
      <p className="text-xs text-gray-500">{operator?.name} · {dest(t.destinationId)?.name}</p>
      <p className="mt-1 line-clamp-2 text-sm text-gray-600">{t.summary}</p>
      <div className="mt-auto pt-3"><PriceTag price={t.price} /></div>
    </Link>
  );
}

export function OperatorCard({ o }: { o: Operator }) {
  return (
    <Link href={`/operators/${o.slug}`} className="card group block p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold group-hover:text-brand-green">{o.name}</h3>
        <DemoBadge source={o.source} verified={o.verified} />
      </div>
      <p className="text-xs text-gray-500">{dest(o.destinationId)?.name}</p>
      <p className="mt-1 line-clamp-2 text-sm text-gray-600">{o.summary}</p>
      <div className="mt-2 flex flex-wrap gap-1">{o.categories.map((c) => <span key={c} className="chip capitalize">{c.replace("-", " ")}</span>)}</div>
    </Link>
  );
}

export const SERVICE_LABEL: Record<string, string> = {
  "car-hire": "Car hire", "4x4-hire": "4x4 hire", transfer: "Transfers", bus: "Intercity bus", airline: "Domestic flights", "charter-flight": "Charter flights", boat: "Boat transfers",
};

export function stayIcon(type: string) {
  return ({ hotel: "🏨", lodge: "🛖", camp: "⛺", campsite: "🏕️", backpackers: "🎒", guesthouse: "🏡", "self-catering": "🏠" } as Record<string, string>)[type] ?? "🛏️";
}

export function LogisticsCard({ l, children }: { l: LogisticsProvider; children?: React.ReactNode }) {
  return (
    <div className="card flex flex-col p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold">{l.name}</h3>
        <DemoBadge source={l.source} verified={l.verified} />
      </div>
      <div className="mt-1 flex flex-wrap gap-1">{l.services.map((s) => <span key={s} className="chip">{SERVICE_LABEL[s]}</span>)}</div>
      <p className="mt-2 text-sm text-gray-600">{l.summary}</p>
      <p className="mt-2 text-xs text-gray-500">Serves: {l.serviceAreas.length > 8 ? "Nationwide" : l.serviceAreas.map((a) => dest(a)?.name.split(" —")[0].split(" &")[0]).join(", ")}</p>
      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
        <PriceTag price={l.priceFrom} />
        {children}
      </div>
    </div>
  );
}
