import Link from "next/link";
import { getCeremonies, getTours } from "@/lib/repo";
import { PageHeader } from "@/components/Footer";
import { ACTIVITY_ITEMS } from "@/data/activities";

export const metadata = { title: "Activities" };

export default async function ActivitiesPage() {
  const [tours, ceremonies] = await Promise.all([getTours(), getCeremonies()]);
  const counts: Record<string, string> = { "/tours": `${tours.length} tours`, "/ceremonies": `${ceremonies.length} ceremonies` };
  return (
    <>
      <PageHeader eyebrow="Activities" title="Things to do in Zambia"
        intro="Track wildlife on foot, raft the Zambezi, cast for tigerfish, or join thousands at a royal ceremony. Choose an activity type to start." />
      <div className="container-app mt-8">
        <ul className="grid gap-4 sm:grid-cols-2">
          {ACTIVITY_ITEMS.map((a) => (
            <li key={a.href}>
              <Link href={a.href} className="card group flex h-full flex-col overflow-hidden">
                <div className="relative flex h-32 items-center justify-center" style={{ background: `linear-gradient(135deg, ${a.gradient[0]}, ${a.gradient[1]})` }}>
                  <span aria-hidden className="text-5xl drop-shadow transition group-hover:scale-110">{a.icon}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-ink">{counts[a.href]}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-extrabold leading-snug group-hover:text-brand-green">{a.label}</h2>
                  <p className="mt-1.5 flex-1 text-sm text-gray-600">{a.description}</p>
                  <span className="mt-3 text-sm font-semibold text-brand-green">Explore {a.label.toLowerCase()} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
