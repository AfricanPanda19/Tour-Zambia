import Link from "next/link";
import { PageHeader } from "@/components/Footer";
import { PLANNER_ITEMS } from "@/data/planner";

export const metadata = { title: "Planner" };

export default function PlannerHome() {
  return (
    <>
      <PageHeader eyebrow="Planner" title="Plan your journey"
        intro="Build your route, work out the fuel, find transport and tour operators, and keep the important numbers close." />
      <div className="container-app mt-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLANNER_ITEMS.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="card group flex h-full flex-col overflow-hidden">
                <div className="flex h-28 items-center justify-center" style={{ background: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})` }}>
                  <span aria-hidden className="text-5xl drop-shadow transition group-hover:scale-110">{p.icon}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-extrabold leading-snug group-hover:text-brand-green">{p.label}</h2>
                  <p className="mt-1.5 flex-1 text-sm text-gray-600">{p.description}</p>
                  <span className="mt-3 text-sm font-semibold text-brand-green">Open {p.label.toLowerCase()} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
