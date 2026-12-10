import Link from "next/link";
import { notFound } from "next/navigation";
import { getDestination, getDestinations, getLogistics, getOperators, getStays, getTours } from "@/lib/repo";
import { LogisticsCard, OperatorCard, StayCard, TourCard, Visual } from "@/components/Cards";
import { EnquiryButton } from "@/components/EnquiryButton";
import { findRoute, formatHours } from "@/lib/routing";
import ZambiaMap from "@/components/map/ZambiaMap";
import { NavigateButton } from "@/components/NavigateButton";
import { nodeById } from "@/data/roads";
import { categoryById } from "@/data/categories";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export async function generateStaticParams() {
  return (await getDestinations()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = await getDestination((await params).slug);
  return { title: d?.name ?? "Destination" };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = await getDestination((await params).slug);
  if (!d) notFound();
  const [stays, tours, operators, logistics] = await Promise.all([getStays({ destination: d.id }), getTours({ destination: d.id }), getOperators(), getLogistics({ area: d.id })]);
  const localOps = operators.filter((o) => o.destinationId === d.id);
  const fromLusaka = d.nodeId !== "lusaka" ? findRoute("lusaka", d.nodeId, true) ?? findRoute("lusaka", d.nodeId) : null;

  return (
    <>
      <div className="relative">
        <Visual gradient={d.gradient} icon={d.icon} className="h-48 sm:h-64" />
        <div className="container-app relative -mt-12">
          <div className="card p-5 sm:p-6">
            <div className="text-xs font-bold uppercase tracking-widest text-brand-orange">{d.province} Province</div>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{d.name}</h1>
            <p className="mt-1 font-medium text-brand-green">{d.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {d.categories.map((c) => { const cat = categoryById(c)!; return (
                <Link key={c} href={`/destinations?category=${c}`} className="chip hover:bg-brand-green hover:text-white">{cat.icon} {cat.label}</Link>
              ); })}
            </div>
            <p className="mt-3 text-gray-700">{d.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/plan?stops=${d.id}:2`} className="btn-accent">Add to a trip</Link>
              <Link href={`/fuel?from=lusaka&to=${d.nodeId}`} className="btn-ghost">⛽ Fuel from Lusaka</Link>
              <NavigateButton destination={d.coordinates} label="Directions" />
            </div>
          </div>
        </div>
      </div>

      <div className="container-app mt-6 grid gap-4 md:grid-cols-3">
        <div className="card p-4">
          <h2 className="font-bold">Highlights</h2>
          <ul className="mt-2 space-y-1 text-sm text-gray-700">{d.highlights.map((h) => <li key={h}>• {h}</li>)}</ul>
        </div>
        <div className="card p-4">
          <h2 className="font-bold">When to go</h2>
          <div className="mt-3 grid grid-cols-6 gap-1">
            {MONTHS.map((m, i) => (
              <div key={m} className={`rounded-md py-1 text-center text-xs font-medium ${d.bestMonths.includes(i + 1) ? "bg-brand-green text-white" : "bg-gray-100 text-gray-400"}`}>{m}</div>
            ))}
          </div>
          <p className="mt-3 text-sm text-gray-600">
            Rainy season access: <strong className={d.rainySeason === "open" ? "text-brand-green" : "text-brand-orange-dark"}>{d.rainySeason}</strong>
            {d.rainyNote && <> — {d.rainyNote}</>}
          </p>
        </div>
        <div className="card p-4">
          <h2 className="font-bold">Getting there</h2>
          {fromLusaka ? (
            <p className="mt-2 text-sm text-gray-700">From Lusaka by road: about <strong>{fromLusaka.km} km</strong>, roughly <strong>{formatHours(fromLusaka.hours)}</strong> of driving.</p>
          ) : <p className="mt-2 text-sm text-gray-700">You're in the capital. Most road trips start here.</p>}
          <Link href="/logistics" className="mt-2 inline-block text-sm font-semibold text-brand-green hover:underline">Flights, buses and car hire →</Link>
        </div>
      </div>

      <section className="container-app mt-6">
        <div className="card overflow-hidden">
          <ZambiaMap className="h-64 sm:h-80" destinations={[d]} showFuel
            routes={fromLusaka ? [fromLusaka.legs] : []}
            stops={d.nodeId !== "lusaka" ? [{ lat: nodeById("lusaka")!.lat, lng: nodeById("lusaka")!.lng, label: "★", title: "Lusaka", start: true }] : []} />
        </div>
      </section>

      <Block title={`Where to stay (${stays.length})`} empty="No listings here yet.">
        {stays.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{stays.map((s) => <StayCard key={s.id} s={s} />)}</div>}
      </Block>
      <Block title={`Tours & activities (${tours.length})`} empty="No tours listed yet.">
        {tours.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tours.map((t) => <TourCard key={t.id} t={t} operator={operators.find((o) => o.id === t.operatorId)} />)}</div>}
      </Block>
      {localOps.length > 0 && (
        <Block title="Local tour operators"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{localOps.map((o) => <OperatorCard key={o.id} o={o} />)}</div></Block>
      )}
      <Block title="Transport & logistics">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {logistics.slice(0, 6).map((l) => <LogisticsCard key={l.id} l={l}><EnquiryButton compact name={l.name} contact={l.contact} booking={l.booking} label="Contact" /></LogisticsCard>)}
        </div>
      </Block>
    </>
  );
}

function Block({ title, empty, children }: { title: string; empty?: string; children: React.ReactNode }) {
  return (
    <section className="container-app mt-10">
      <h2 className="mb-4 text-xl font-extrabold">{title}</h2>
      {children || <p className="text-sm text-gray-500">{empty}</p>}
    </section>
  );
}
