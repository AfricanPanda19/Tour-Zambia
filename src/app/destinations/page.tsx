import Link from "next/link";
import { redirect } from "next/navigation";
import { getDestinations } from "@/lib/repo";
import { PageHeader } from "@/components/Footer";
import { DESTINATION_CATEGORIES, categoryById } from "@/data/categories";

export const metadata = { title: "Destinations" };

export default async function DestinationsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  // Old filter links (/destinations?category=waterfalls) now have their own pages.
  const old = categoryById((await searchParams).category ?? "");
  if (old) redirect(`/destinations/${old.slug}`);

  const all = await getDestinations();
  const count = (id: string) => all.filter((d) => d.categories.some((c) => c === id)).length;

  return (
    <>
      <PageHeader eyebrow="Explore" title="Destinations across Zambia"
        intro="From the thunder of Victoria Falls to quiet northern waterfalls, from big-game national parks to royal ceremonies on the floodplain, Zambia has something for every traveller. Choose a type of destination to start exploring." />
      <div className="container-app mt-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATION_CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={`/destinations/${c.slug}`} className="card group flex h-full flex-col overflow-hidden">
                <div className="relative flex h-32 items-center justify-center" style={{ background: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})` }}>
                  <span aria-hidden className="text-5xl drop-shadow transition group-hover:scale-110">{c.icon}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-ink">{count(c.id)} {count(c.id) === 1 ? "place" : "places"}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-extrabold leading-snug group-hover:text-brand-green">{c.label}</h2>
                  <p className="mt-1.5 flex-1 text-sm text-gray-600">{c.description}</p>
                  <span className="mt-3 text-sm font-semibold text-brand-green">Explore {c.label.toLowerCase()} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
