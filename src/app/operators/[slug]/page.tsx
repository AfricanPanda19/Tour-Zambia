import Link from "next/link";
import { notFound } from "next/navigation";
import { getDestination, getOperator, getOperators, getTours } from "@/lib/repo";
import { TourCard } from "@/components/Cards";
import { DemoBadge } from "@/components/DemoBadge";
import { EnquiryButton } from "@/components/EnquiryButton";
import { PageHeader } from "@/components/Footer";

export async function generateStaticParams() { return (await getOperators()).map((o) => ({ slug: o.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return { title: (await getOperator((await params).slug))?.name ?? "Operator" };
}

export default async function OperatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const o = await getOperator((await params).slug);
  if (!o) notFound();
  const [tours, d] = await Promise.all([getTours({ operatorId: o.id }), getDestination(o.destinationId)]);
  return (
    <>
      <PageHeader eyebrow="Tour operator" title={o.name} intro={o.summary}>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <DemoBadge source={o.source} verified={o.verified} />
          {d && <Link href={`/destinations/${d.slug}`} className="chip">{d.name}</Link>}
          {o.categories.map((c) => <span key={c} className="chip-orange capitalize">{c.replace("-", " ")}</span>)}
        </div>
        <div className="mt-4"><EnquiryButton name={o.name} contact={o.contact} booking={o.booking} label="Contact operator" /></div>
      </PageHeader>
      <section className="container-app mt-8">
        <h2 className="mb-4 text-xl font-extrabold">Tours ({tours.length})</h2>
        {tours.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{tours.map((t) => <TourCard key={t.id} t={t} operator={o} />)}</div>
          : <p className="text-gray-500">This operator hasn't listed any tours yet. Send them an enquiry.</p>}
      </section>
    </>
  );
}
