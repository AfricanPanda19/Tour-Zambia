import Link from "next/link";
import { notFound } from "next/navigation";
import { destName, getDestination, getStay, getStays, getTours, getOperators } from "@/lib/repo";
import { StayCard, TourCard, Visual, stayIcon } from "@/components/Cards";
import { PriceTag } from "@/components/PriceTag";
import { DemoBadge } from "@/components/DemoBadge";
import { EnquiryButton } from "@/components/EnquiryButton";
import { NavigateButton } from "@/components/NavigateButton";

export async function generateStaticParams() { return (await getStays()).map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return { title: (await getStay((await params).slug))?.name ?? "Stay" };
}

export default async function StayDetail({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getStay((await params).slug);
  if (!s) notFound();
  const d = await getDestination(s.destinationId);
  const [nearby, tours, operators] = await Promise.all([getStays({ destination: s.destinationId }), getTours({ destination: s.destinationId }), getOperators()]);

  return (
    <>
      {d && <Visual gradient={d.gradient} icon={stayIcon(s.type)} className="h-44 sm:h-56" />}
      <div className="container-app -mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip capitalize">{s.type}</span>
            <span className="chip-orange capitalize">{s.tier === "mid" ? "Mid-range" : s.tier}</span>
            <DemoBadge source={s.source} verified={s.verified} />
          </div>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{s.name}</h1>
          {d && <Link href={`/destinations/${d.slug}`} className="text-sm font-medium text-brand-green hover:underline">{d.name}</Link>}
          <p className="mt-4 text-gray-700">{s.summary}</p>
          {s.amenities.length > 0 && (
            <>
              <h2 className="mt-6 font-bold">Facilities</h2>
              <div className="mt-2 flex flex-wrap gap-2">{s.amenities.map((a) => <span key={a} className="rounded-full border border-gray-200 px-3 py-1 text-sm">{a}</span>)}</div>
            </>
          )}
        </div>
        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <PriceTag price={s.priceFrom} size="lg" />
          {s.priceFrom?.note && <p className="mt-1 text-xs text-gray-500">{s.priceFrom.note}</p>}
          <div className="mt-4"><EnquiryButton name={s.name} contact={s.contact} booking={s.booking} /></div>
          <p className="mt-3 text-xs text-gray-500">Send an enquiry by WhatsApp or email. Online booking is coming soon.</p>
          {(s.coordinates ?? d?.coordinates) && (
            <div className="mt-3"><NavigateButton destination={(s.coordinates ?? d!.coordinates)} label={s.coordinates ? "Directions" : `Directions to ${d!.name.split(" —")[0]}`} className="btn-ghost w-full" /></div>
          )}
          {d && <Link href={`/fuel?from=lusaka&to=${d.nodeId}`} className="mt-4 block text-sm font-semibold text-brand-green hover:underline">⛽ Fuel cost from Lusaka →</Link>}
        </aside>
      </div>

      {tours.length > 0 && (
        <section className="container-app mt-10">
          <h2 className="mb-4 text-xl font-extrabold">Things to do nearby</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tours.slice(0, 3).map((t) => <TourCard key={t.id} t={t} operator={operators.find((o) => o.id === t.operatorId)} />)}</div>
        </section>
      )}
      {nearby.length > 1 && (
        <section className="container-app mt-10">
          <h2 className="mb-4 text-xl font-extrabold">Other stays in {destName(s.destinationId)}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{nearby.filter((n) => n.id !== s.id).slice(0, 3).map((n) => <StayCard key={n.id} s={n} />)}</div>
        </section>
      )}
    </>
  );
}
