import { getDestinations, getOperators, getTours } from "@/lib/repo";
import { OperatorCard, TourCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";
import { Filters } from "@/components/Filters";

export const metadata = { title: "Tours & operators" };
const CATS = ["safari", "walking", "adventure", "water", "fishing", "scenic-flight", "birding", "cultural", "city"];

export default async function ToursPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const [tours, operators, destinations] = await Promise.all([getTours({ destination: sp.destination, category: sp.category }), getOperators(sp.destination), getDestinations()]);
  const allOps = await getOperators();
  const shownOps = sp.category ? operators.filter((o) => o.categories.includes(sp.category as never)) : operators;
  return (
    <>
      <PageHeader eyebrow="Experiences" title="Tours & tour operators" intro="Safaris, rafting, fishing, culture and city tours from Zambian operators.">
        <Filters action="/tours" fields={[
          { name: "destination", label: "Destination", value: sp.destination, options: destinations.map((d) => ({ value: d.id, label: d.name })) },
          { name: "category", label: "Type", value: sp.category, options: CATS.map((c) => ({ value: c, label: c[0].toUpperCase() + c.slice(1).replace("-", " ") })) },
        ]} />
      </PageHeader>
      <section className="container-app mt-6">
        <h2 className="mb-4 text-xl font-extrabold">Tours ({tours.length})</h2>
        {tours.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tours.map((t) => <TourCard key={t.id} t={t} operator={allOps.find((o) => o.id === t.operatorId)} />)}</div>
          : <p className="text-gray-500">No tours match those filters.</p>}
      </section>
      <section className="container-app mt-10">
        <h2 className="mb-4 text-xl font-extrabold">Operators ({shownOps.length})</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shownOps.map((o) => <OperatorCard key={o.id} o={o} />)}</div>
      </section>
    </>
  );
}
