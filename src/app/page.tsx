import Link from "next/link";
import { getDestinations, getStays, getTours, getOperators } from "@/lib/repo";
import { DestinationCard, StayCard, TourCard } from "@/components/Cards";

const TOOLS = [
  { href: "/stay", title: "Find a place to stay", text: "Lodges, hotels, camps and campsites, in Kwacha.", icon: "🛏️" },
  { href: "/plan", title: "Plan an itinerary", text: "Day-by-day route, drive times and season tips.", icon: "🗺️" },
  { href: "/fuel", title: "Calculate fuel costs", text: "Litres and Kwacha for any route, by vehicle.", icon: "⛽" },
  { href: "/tours", title: "Tours & operators", text: "Safaris, rafting, fishing, culture and more.", icon: "🦒" },
  { href: "/logistics", title: "Transport & logistics", text: "Car and 4x4 hire, buses, flights, transfers.", icon: "🚙" },
  { href: "/destinations", title: "Explore destinations", text: "Parks, lakes, waterfalls and towns.", icon: "🧭" },
];

export default async function Home() {
  const [destinations, stays, tours, operators] = await Promise.all([getDestinations(), getStays(), getTours(), getOperators()]);
  const featuredStays = ["acc-jollyboys-backpackers", "acc-mukambi-safari-lodge", "acc-lake-kariba-inns", "acc-croc-valley-camp"].map((id) => stays.find((s) => s.id === id)!).filter(Boolean);
  const featuredTours = tours.filter((t) => t.price.currency === "ZMW").slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-light via-white to-brand-orange-light">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-orange/15 blur-2xl" />
        <div className="container-app relative py-12 sm:py-20">
          <span className="chip-orange">Muli shani? Welcome 👋</span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Explore <span className="text-brand-green">your Zambia</span>, from <span className="text-brand-orange">the Falls</span> to Lake Tanganyika
          </h1>
          <p className="mt-4 max-w-xl text-lg text-gray-600">Find somewhere to stay, plan the drive, work out the fuel and contact local tour and transport providers, all in Kwacha.</p>
          <form action="/search" className="mt-6 flex max-w-xl gap-2 rounded-full border border-gray-200 bg-white p-1.5 shadow-sm">
            <input name="q" className="min-w-0 flex-1 rounded-full px-4 text-sm outline-none" placeholder="Try “Livingstone”, “camping” or “fishing”" aria-label="Search" />
            <button className="btn-primary">Search</button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link href="/plan" className="btn-accent">Plan a trip</Link>
            <Link href="/fuel" className="btn-ghost">⛽ Fuel calculator</Link>
          </div>
        </div>
      </section>

      <section className="container-app mt-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="card group flex items-start gap-3 p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green-light text-2xl">{t.icon}</span>
              <span>
                <span className="block font-bold group-hover:text-brand-green">{t.title}</span>
                <span className="hidden text-sm text-gray-600 sm:block">{t.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Section title="Popular destinations" href="/destinations">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{destinations.slice(0, 8).map((d) => <DestinationCard key={d.id} d={d} />)}</div>
      </Section>

      <Section title="Stays in Kwacha" subtitle="Local-friendly prices, from campsites to lodges" href="/stay">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{featuredStays.map((s) => <StayCard key={s.id} s={s} />)}</div>
      </Section>

      <Section title="Weekend experiences" href="/tours">
        <div className="grid gap-4 md:grid-cols-3">{featuredTours.map((t) => <TourCard key={t.id} t={t} operator={operators.find((o) => o.id === t.operatorId)} />)}</div>
      </Section>

      <section className="container-app mt-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand-green p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold">Run a lodge, tour or transport business?</h2>
            <p className="mt-1 text-white/80">List it on Tour Zambia and reach travellers from across the country.</p>
          </div>
          <Link href="/about#providers" className="btn bg-white text-brand-green hover:bg-brand-orange-light">Find out more</Link>
        </div>
      </section>
    </>
  );
}

function Section({ title, subtitle, href, children }: { title: string; subtitle?: string; href: string; children: React.ReactNode }) {
  return (
    <section className="container-app mt-12">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
        <Link href={href} className="shrink-0 text-sm font-semibold text-brand-green hover:underline">See all →</Link>
      </div>
      {children}
    </section>
  );
}
