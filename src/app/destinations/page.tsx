import { getDestinations } from "@/lib/repo";
import { DestinationCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";

export const metadata = { title: "Destinations" };

export default async function DestinationsPage() {
  const destinations = await getDestinations();
  return (
    <>
      <PageHeader eyebrow="Explore" title="Destinations across Zambia" intro="National parks, lakes, waterfalls and towns, in all ten provinces." />
      <div className="container-app mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {destinations.map((d) => <DestinationCard key={d.id} d={d} />)}
      </div>
    </>
  );
}
