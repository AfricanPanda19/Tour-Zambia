import Link from "next/link";
import { getDestinations } from "@/lib/repo";
import { DestinationCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";
import { DESTINATION_CATEGORIES, categoryById } from "@/data/categories";
import { ScrollActiveIntoView } from "@/components/ScrollActiveIntoView";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const c = categoryById((await searchParams).category ?? "");
  return { title: c ? `${c.label} — Destinations` : "Destinations" };
}

export default async function DestinationsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const requested = (await searchParams).category;
  const active = requested && categoryById(requested) ? requested : undefined;
  const [all, shown] = await Promise.all([getDestinations(), getDestinations(active)]);
  const count = (id: string) => all.filter((d) => d.categories.some((c) => c === id)).length;

  return (
    <>
      <PageHeader eyebrow="Explore" title="Destinations across Zambia" intro="Cities, waterfalls, national parks, ceremonies, lakes and heritage sites across Zambia.">
        <nav aria-label="Filter destinations by category" className="relative -mx-4 mt-5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <ScrollActiveIntoView selector="#destination-filters [aria-current=page]" deps={active} />
          <ul id="destination-filters" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            <li><Chip href="/destinations" active={!active} label="All" count={all.length} /></li>
            {DESTINATION_CATEGORIES.map((c) => (
              <li key={c.id}><Chip href={`/destinations?category=${c.id}`} active={active === c.id} label={c.label} icon={c.icon} count={count(c.id)} /></li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <div className="container-app mt-6">
        {active === "ceremonies-culture" && (
          <Link href="/ceremonies" className="card mb-5 flex items-center gap-3 border-brand-orange/30 bg-brand-orange-light p-4">
            <span aria-hidden className="text-2xl">📅</span>
            <span className="flex-1 text-sm"><strong className="block text-ink">Traditional ceremonies calendar</strong><span className="text-gray-600">All of Zambia's annual ceremonies by month and province, from the Ministry of Tourism.</span></span>
            <span className="font-semibold text-brand-green">→</span>
          </Link>
        )}
        <p className="mb-4 text-sm text-gray-500">
          {shown.length} {shown.length === 1 ? "destination" : "destinations"}{active && <> in <strong className="text-ink">{categoryById(active)!.label}</strong></>}
          {shown.length > 0 && <> · <Link href={active ? `/map?category=${active}` : "/map"} className="font-semibold text-brand-green hover:underline">View on map</Link></>}
        </p>
        {shown.length && active && shown.every((d) => d.significance) ? (
          <div className="space-y-8">
            {(["major", "minor"] as const).map((level) => {
              const group = shown.filter((d) => (d.significance ?? "minor") === level);
              if (!group.length) return null;
              return (
                <section key={level}>
                  <h2 className="mb-3 text-lg font-extrabold">{level === "major" ? "★ Major" : "Minor"} {categoryById(active)!.label.toLowerCase()} <span className="text-sm font-medium text-gray-400">({group.length})</span></h2>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{group.map((d) => <DestinationCard key={d.id} d={d} />)}</div>
                </section>
              );
            })}
          </div>
        ) : shown.length ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{shown.map((d) => <DestinationCard key={d.id} d={d} />)}</div>
        ) : (
          <p className="py-12 text-center text-gray-500">No destinations in this category yet. <Link href="/destinations" className="font-semibold text-brand-green">See all destinations</Link></p>
        )}
      </div>
    </>
  );
}

function Chip({ href, active, label, icon, count }: { href: string; active: boolean; label: string; icon?: string; count: number }) {
  return (
    <Link href={href} scroll={false} aria-current={active ? "page" : undefined}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition ${
        active ? "border-brand-green bg-brand-green text-white" : "border-gray-200 bg-white text-gray-700 hover:border-brand-green hover:text-brand-green"}`}>
      {icon && <span aria-hidden>{icon}</span>}
      {label}
      <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>{count}</span>
    </Link>
  );
}
