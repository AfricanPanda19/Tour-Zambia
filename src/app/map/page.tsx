import { getDestinations, getStays, getTours } from "@/lib/repo";
import MapExplorer from "./MapExplorer";

export const metadata = { title: "Map" };

export default async function MapPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const [destinations, stays, tours] = await Promise.all([getDestinations(), getStays(), getTours()]);
  const withCounts = destinations.map((d) => ({
    ...d,
    counts: { stays: stays.filter((s) => s.destinationId === d.id).length, tours: tours.filter((t) => t.destinationId === d.id).length },
  }));
  return <MapExplorer destinations={withCounts} initialCategory={category} />;
}
