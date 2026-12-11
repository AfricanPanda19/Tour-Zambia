import Form from "next/form";
import { getDestinations, getOperators, search } from "@/lib/repo";
import { CeremonyRow } from "@/components/CeremonyRow";
import { DestinationCard, LogisticsCard, OperatorCard, StayCard, TourCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q ?? "";
  const [r, ops, dests] = await Promise.all([search(q), getOperators(), getDestinations()]);
  const dest = (id?: string) => (id ? dests.find((d) => d.id === id) : undefined);
  const total = r.destinations.length + r.ceremonies.length + r.stays.length + r.tours.length + r.operators.length + r.logistics.length;
  return (
    <>
      <PageHeader title="Search Tour Zambia">
        <Form action="/search" className="mt-4 flex max-w-xl gap-2">
          <input name="q" defaultValue={q} autoFocus className="input" placeholder="Place, lodge, activity…" />
          <button className="btn-primary">Search</button>
        </Form>
      </PageHeader>
      <div className="container-app mt-6 space-y-10">
        {q && <p className="text-sm text-gray-500">{total} results for “{q}”</p>}
        <Group title="Destinations" n={r.destinations.length}>{r.destinations.map((d) => <DestinationCard key={d.id} d={d} />)}</Group>
        <Group title="Traditional ceremonies" n={r.ceremonies.length}>{r.ceremonies.map((c) => <CeremonyRow as="div" key={c.id} c={c} page={dest(c.destinationId)} near={dest(c.near)} />)}</Group>
        <Group title="Stays" n={r.stays.length}>{r.stays.map((s) => <StayCard key={s.id} s={s} />)}</Group>
        <Group title="Tours" n={r.tours.length}>{r.tours.map((t) => <TourCard key={t.id} t={t} operator={ops.find((o) => o.id === t.operatorId)} />)}</Group>
        <Group title="Operators" n={r.operators.length}>{r.operators.map((o) => <OperatorCard key={o.id} o={o} />)}</Group>
        <Group title="Transport" n={r.logistics.length}>{r.logistics.map((l) => <LogisticsCard key={l.id} l={l} />)}</Group>
      </div>
    </>
  );
}

function Group({ title, n, children }: { title: string; n: number; children: React.ReactNode }) {
  if (!n) return null;
  return (
    <section>
      <h2 className="mb-3 text-lg font-extrabold">{title} ({n})</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}
