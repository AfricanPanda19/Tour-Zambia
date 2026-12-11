import Link from "next/link";
import { getCeremonies, getDestinations } from "@/lib/repo";
import { PageHeader } from "@/components/Footer";
import { CeremonyRow, MONTHS } from "@/components/CeremonyRow";
import { ScrollActiveIntoView } from "@/components/ScrollActiveIntoView";
import { CEREMONY_SOURCE } from "@/data/ceremonies";
import type { Province } from "@/lib/types";

export const metadata = { title: "Traditional ceremonies calendar" };

const PROVINCES: Province[] = ["Central", "Copperbelt", "Eastern", "Luapula", "Lusaka", "Muchinga", "Northern", "North-Western", "Southern", "Western"];

export default async function CeremoniesPage({ searchParams }: { searchParams: Promise<{ month?: string; province?: string }> }) {
  const sp = await searchParams;
  const m = Number(sp.month);
  const month = Number.isInteger(m) && m >= 1 && m <= 12 ? m : undefined;
  const province = PROVINCES.find((p) => p === sp.province);
  const [all, shown, destinations] = await Promise.all([getCeremonies({ province }), getCeremonies({ month, province }), getDestinations()]);
  const dest = (id?: string) => (id ? destinations.find((d) => d.id === id) : undefined);
  const href = (q: { month?: number; province?: string }) => {
    const p = new URLSearchParams();
    if (q.month) p.set("month", String(q.month));
    if (q.province) p.set("province", q.province);
    const s = p.toString();
    return s ? `/ceremonies?${s}` : "/ceremonies";
  };
  const groups = [...new Set(shown.map((c) => c.month))];

  return (
    <>
      <PageHeader eyebrow="Culture" title="Traditional ceremonies calendar"
        intro="Zambia's annual traditional ceremonies, from the Ministry of Tourism's calendar. Ceremonies marked ★ have their own page with travel details.">
        <nav aria-label="Filter by month" className="relative -mx-4 mt-5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <ScrollActiveIntoView selector="#month-filters [aria-current=page]" deps={month} />
          <ul id="month-filters" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            <li><Chip href={href({ province })} active={!month} label="All months" count={all.length} /></li>
            {MONTHS.map((name, i) => {
              const n = all.filter((c) => c.month === i + 1).length;
              return n ? <li key={name}><Chip href={href({ month: i + 1, province })} active={month === i + 1} label={name.slice(0, 3)} count={n} /></li> : null;
            })}
          </ul>
        </nav>
        <form action="/ceremonies" className="mt-3 flex items-center gap-2">
          {month && <input type="hidden" name="month" value={month} />}
          <label htmlFor="province" className="text-sm font-medium text-gray-600">Province</label>
          <select id="province" name="province" defaultValue={province ?? ""} className="input max-w-56 py-2">
            <option value="">All provinces</option>
            {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <button className="btn-ghost py-2">Show</button>
        </form>
      </PageHeader>

      <div className="container-app mt-6">
        <p className="mb-4 text-sm text-gray-500">
          {shown.length} {shown.length === 1 ? "ceremony" : "ceremonies"}
          {month && <> in <strong className="text-ink">{MONTHS[month - 1]}</strong></>}
          {province && <> in <strong className="text-ink">{province} Province</strong></>}
        </p>
        {shown.length === 0 && <p className="py-12 text-center text-gray-500">No ceremonies listed for this choice. <Link href="/ceremonies" className="font-semibold text-brand-green">See all</Link></p>}
        <div className="space-y-8">
          {groups.map((g) => (
            <section key={g ?? "tbc"}>
              <h2 className="mb-3 text-lg font-extrabold">{g ? MONTHS[g - 1] : "Month to be confirmed"}</h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {shown.filter((c) => c.month === g).map((c) => <CeremonyRow key={c.id} c={c} page={dest(c.destinationId)} near={dest(c.near)} />)}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-10 rounded-xl bg-brand-orange-light p-4 text-sm text-brand-orange-dark">
          Exact dates change every year, and some depend on the moon, the rains or the floods. Always confirm with the Ministry of Tourism or the chief's palace before you travel.
          Source: <a href={CEREMONY_SOURCE} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Ministry of Tourism ceremonies calendar ↗</a>
        </p>
      </div>
    </>
  );
}

function Chip({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link href={href} scroll={false} aria-current={active ? "page" : undefined}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition ${
        active ? "border-brand-green bg-brand-green text-white" : "border-gray-200 bg-white text-gray-700 hover:border-brand-green hover:text-brand-green"}`}>
      {label}
      <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>{count}</span>
    </Link>
  );
}
