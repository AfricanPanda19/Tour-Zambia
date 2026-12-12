import Link from "next/link";
import { getDestinations } from "@/lib/repo";
import { DestinationCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";
import { DESTINATION_CATEGORIES, type CategoryInfo } from "@/data/categories";

/** One destination category, e.g. /destinations/waterfalls. */
export default async function CategoryView({ category }: { category: CategoryInfo }) {
  const shown = await getDestinations(category.id);
  const grouped = shown.length > 0 && shown.every((d) => d.significance);
  const others = DESTINATION_CATEGORIES.filter((c) => c.id !== category.id);

  return (
    <>
      <PageHeader eyebrow="Destinations" title={`${category.icon} ${category.label}`} intro={category.description}>
        <nav aria-label="Breadcrumb" className="mt-4 text-sm text-gray-500">
          <Link href="/destinations" className="font-medium text-brand-green hover:underline">All destination types</Link>
          <span aria-hidden> / </span><span>{category.label}</span>
        </nav>
      </PageHeader>
      <div className="container-app mt-6">
        {category.id === "ceremonies-culture" && (
          <Link href="/ceremonies" className="card mb-5 flex items-center gap-3 border-brand-orange/30 bg-brand-orange-light p-4">
            <span aria-hidden className="text-2xl">📅</span>
            <span className="flex-1 text-sm"><strong className="block text-ink">Traditional ceremonies calendar</strong><span className="text-gray-600">All of Zambia's annual ceremonies by month and province, from the Ministry of Tourism.</span></span>
            <span className="font-semibold text-brand-green">→</span>
          </Link>
        )}
        <p className="mb-4 text-sm text-gray-500">
          {shown.length} {shown.length === 1 ? "destination" : "destinations"}
          {shown.length > 0 && <> · <Link href={`/map?category=${category.id}`} className="font-semibold text-brand-green hover:underline">View on map</Link></>}
        </p>
        {grouped ? (
          <div className="space-y-8">
            {(["major", "minor"] as const).map((level) => {
              const group = shown.filter((d) => d.significance === level);
              if (!group.length) return null;
              return (
                <section key={level}>
                  <h2 className="mb-3 text-lg font-extrabold">{level === "major" ? "★ Major" : "Minor"} {category.label.toLowerCase()} <span className="text-sm font-medium text-gray-400">({group.length})</span></h2>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{group.map((d) => <DestinationCard key={d.id} d={d} />)}</div>
                </section>
              );
            })}
          </div>
        ) : shown.length ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{shown.map((d) => <DestinationCard key={d.id} d={d} />)}</div>
        ) : (
          <p className="py-12 text-center text-gray-500">No destinations here yet.</p>
        )}

        <section className="mt-12">
          <h2 className="mb-3 text-lg font-extrabold">Other destination types</h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((c) => (
              <li key={c.id}><Link href={`/destinations/${c.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition hover:border-brand-green hover:text-brand-green"><span aria-hidden>{c.icon}</span>{c.label}</Link></li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
