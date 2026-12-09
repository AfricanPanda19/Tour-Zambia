import { getDestinations, getStays } from "@/lib/repo";
import { StayCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";
import { Filters } from "@/components/Filters";

export const metadata = { title: "Accommodation" };

type SP = Promise<Record<string, string | undefined>>;

export default async function StayPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const [stays, destinations] = await Promise.all([
    getStays({ destination: sp.destination, type: sp.type, tier: sp.tier, maxZmw: sp.max ? +sp.max : undefined }),
    getDestinations(),
  ]);
  return (
    <>
      <PageHeader eyebrow="Stay" title="Accommodation" intro="Prices are shown in Kwacha. For places that charge in US dollars, we show the dollar price and an approximate Kwacha figure.">
        <Filters action="/stay" fields={[
          { name: "destination", label: "Destination", value: sp.destination, options: destinations.map((d) => ({ value: d.id, label: d.name })) },
          { name: "type", label: "Type", value: sp.type, options: ["hotel", "lodge", "camp", "campsite", "backpackers", "guesthouse", "self-catering"].map((t) => ({ value: t, label: t[0].toUpperCase() + t.slice(1) })) },
          { name: "tier", label: "Budget", value: sp.tier, options: [{ value: "budget", label: "Budget" }, { value: "mid", label: "Mid-range" }, { value: "luxury", label: "Luxury" }] },
          { name: "max", label: "Max price", value: sp.max, options: [1000, 2500, 5000, 10000].map((n) => ({ value: String(n), label: `Up to K${n.toLocaleString()}` })) },
        ]} />
      </PageHeader>
      <div className="container-app mt-6">
        <p className="mb-4 text-sm text-gray-500">{stays.length} {stays.length === 1 ? "place" : "places"}</p>
        {stays.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{stays.map((s) => <StayCard key={s.id} s={s} />)}</div>
        ) : <p className="py-12 text-center text-gray-500">Nothing matches those filters. Try widening them.</p>}
      </div>
    </>
  );
}
