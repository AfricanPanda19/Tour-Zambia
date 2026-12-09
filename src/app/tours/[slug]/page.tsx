import Link from "next/link";
import { notFound } from "next/navigation";
import { getDestination, getOperator, getTour, getTours } from "@/lib/repo";
import { PriceTag } from "@/components/PriceTag";
import { DemoBadge } from "@/components/DemoBadge";
import { EnquiryButton } from "@/components/EnquiryButton";
import { Visual } from "@/components/Cards";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export async function generateStaticParams() { return (await getTours()).map((t) => ({ slug: t.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return { title: (await getTour((await params).slug))?.name ?? "Tour" };
}

export default async function TourDetail({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getTour((await params).slug);
  if (!t) notFound();
  const [op, d] = await Promise.all([getOperator(t.operatorId), getDestination(t.destinationId)]);
  return (
    <>
      {d && <Visual gradient={d.gradient} icon={d.icon} className="h-40 sm:h-52" />}
      <div className="container-app -mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip-orange capitalize">{t.category.replace("-", " ")}</span>
            <span className="chip">{t.duration}</span>
            <DemoBadge source={t.source} verified={t.verified} />
          </div>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{t.name}</h1>
          <p className="text-sm text-gray-500">
            by {op && <Link href={`/operators/${op.slug}`} className="font-medium text-brand-green hover:underline">{op.name}</Link>}
            {d && <> · <Link href={`/destinations/${d.slug}`} className="hover:underline">{d.name}</Link></>}
          </p>
          <p className="mt-4 text-gray-700">{t.summary}</p>
          <h2 className="mt-6 font-bold">Available</h2>
          <div className="mt-2 grid grid-cols-6 gap-1 sm:grid-cols-12">
            {MONTHS.map((m, i) => (
              <div key={m} className={`rounded-md py-1 text-center text-xs font-medium ${!t.seasonalMonths || t.seasonalMonths.includes(i + 1) ? "bg-brand-green text-white" : "bg-gray-100 text-gray-400"}`}>{m}</div>
            ))}
          </div>
        </div>
        <aside className="card h-fit p-5">
          <PriceTag price={t.price} size="lg" />
          {t.price.note && <p className="mt-1 text-xs text-gray-500">{t.price.note}</p>}
          <div className="mt-4"><EnquiryButton name={`${t.name} (${op?.name ?? ""})`} contact={op?.contact ?? {}} booking={t.booking} /></div>
        </aside>
      </div>
    </>
  );
}
